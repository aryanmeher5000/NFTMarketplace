import { Button } from "./ui/button";

const ErrorMessage = ({ message, refetch }: { message?: string; refetch?: () => void }) => {
  return (
    <div>
      <p className="flex items-center justify-center text-center text-red-500 p-4 h-[20vh] mb-4 rounded-md">
        {message || "Error fetching data!"}
      </p>

      {refetch && (
        <Button className="deleteButton" onClick={() => refetch()}>
          Retry
        </Button>
      )}
    </div>
  );
};

export default ErrorMessage;
