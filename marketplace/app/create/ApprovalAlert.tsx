import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

function ApprovalAlert() {
  return (
    <Alert variant="default" className="w-full">
      <AlertTitle className="text-lg font-medium">
        <AlertCircle className="inline-block mr-1" /> Regarding Approval
      </AlertTitle>
      <AlertDescription>
        Make sure Marketplace has been approved to handle the NFT, else transaction will be reverted!
      </AlertDescription>
    </Alert>
  );
}

export default ApprovalAlert;
