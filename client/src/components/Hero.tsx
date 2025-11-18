import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
}

export default function Hero({ name, title, location, phone, email }: HeroProps) {
  return (
    <section className="w-full bg-gradient-to-b from-primary/5 to-background py-16 md:py-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight" data-testid="text-name">
            {name}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground" data-testid="text-title">
            {title}
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-sm md:text-base">
            <div className="flex items-center gap-2 font-mono" data-testid="text-location">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2 font-mono" data-testid="text-phone">
              <Phone className="w-4 h-4 text-primary" />
              <span>{phone}</span>
            </div>
            <div className="flex items-center gap-2 font-mono" data-testid="text-email">
              <Mail className="w-4 h-4 text-primary" />
              <a href={`mailto:${email}`} className="hover:text-primary transition-colors">
                {email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
            <Button 
              size="lg" 
              data-testid="button-download-resume"
              onClick={() => console.log('Download resume clicked')}
            >
              Download Resume
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              data-testid="button-contact"
              onClick={() => window.location.href = `mailto:${email}`}
            >
              Contact Me
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
