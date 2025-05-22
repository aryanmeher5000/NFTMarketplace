const DataUnavailableMessage = ({ message }: { message?: string }) => {
  return (
    <div className="w-full flex items-center justify-center text-center bg-card p-4 h-[20vh] mb-4 rounded-md">
      {message || "Data not available!"}
    </div>
  );
};

export default DataUnavailableMessage;
