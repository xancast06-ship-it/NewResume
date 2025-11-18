import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-8 bg-muted/30">
      <div className="container mx-auto px-6 max-w-5xl">
        <Separator className="mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p data-testid="text-copyright">
            © {currentYear} Xander Castillo. All rights reserved.
          </p>
          <p data-testid="text-built-with">
            Built with React & TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
