import { Link } from "react-router";
import { Button } from "./ui/button";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-4">
        <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto" />
        <h1 className="text-4xl font-bold text-gray-900">404</h1>
        <p className="text-xl text-gray-600">Page not found</p>
        <p className="text-gray-500">The page you're looking for doesn't exist.</p>
        <Button asChild className="mt-4">
          <Link to="/">Go back home</Link>
        </Button>
      </div>
    </div>
  );
}
