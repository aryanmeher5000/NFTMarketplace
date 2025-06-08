import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

const ErrorAlert = ({ err }: { err?: string }) => {
  if (!err) return null;

  return (
    <Alert variant="destructive">
      <AlertTitle>
        <AlertCircle className="h-4 w-4 inline-block" /> Error
      </AlertTitle>
      <AlertDescription>{err}</AlertDescription>
    </Alert>
  );
};

export default ErrorAlert;
