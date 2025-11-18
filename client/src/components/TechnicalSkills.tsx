import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Wrench, Monitor } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: typeof Code2;
  skills: string[];
}

interface TechnicalSkillsProps {
  categories: SkillCategory[];
}

export default function TechnicalSkills({ categories }: TechnicalSkillsProps) {
  return (
    <section className="w-full py-16 md:py-20 bg-muted/30">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center gap-3 mb-8">
          <Code2 className="w-8 h-8 text-primary" />
          <h2 className="text-3xl md:text-4xl font-bold" data-testid="heading-skills">
            Technical Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, catIndex) => {
            const IconComponent = category.icon;
            return (
              <Card key={catIndex} data-testid={`card-skill-category-${catIndex}`}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <IconComponent className="w-5 h-5 text-primary" />
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex} 
                        variant="secondary"
                        className="hover-elevate cursor-default"
                        data-testid={`badge-skill-${catIndex}-${skillIndex}`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
