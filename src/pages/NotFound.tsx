import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <main className="min-h-dvh flex items-center justify-center bg-background px-5">
    <div className="max-w-md space-y-4">
      <p className="text-sm text-primary font-medium">PAGE NOT FOUND</p>
      <h1 className="text-4xl font-semibold">That page isn't on the team sheet.</h1>
      <p className="text-muted-foreground">The link may be old, or the session may have been deleted.</p>
      <Button asChild><Link to="/">Back to your workspace</Link></Button>
    </div>
  </main>
);

export default NotFound;
