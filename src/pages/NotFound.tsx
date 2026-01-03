import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, Music2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mb-8 glow">
        <Music2 className="w-10 h-10 text-primary-foreground" />
      </div>
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page not found</h2>
      <p className="text-muted-foreground mb-8 max-w-md">
        The page you're looking for doesn't exist or has been moved.
        Let's get you back to the music.
      </p>
      <Button asChild size="lg" className="gradient-primary text-primary-foreground glow-sm">
        <Link to="/" className="flex items-center gap-2">
          <Home className="w-5 h-5" />
          Back to Home
        </Link>
      </Button>
    </div>
  );
};

export default NotFound;
