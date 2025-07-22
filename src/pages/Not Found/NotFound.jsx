import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background px-4 text-center">
      <h1 className="text-6xl font-extrabold text-primary mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold mb-2 text-foreground">
        Page Not Found
      </h2>
      <p className="text-muted-foreground mb-6 max-w-md">
        Sorry, the page you’re looking for doesn’t exist. It might have been
        moved or deleted.
      </p>
      <Button onClick={() => navigate("/")} className="text-base px-6 py-2">
        Go Back Home
      </Button>
    </div>
  );
};

export default NotFound;
