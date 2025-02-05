import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
interface InputProps {
  title: string;
  DialogTriggerButton: React.ReactElement;
  Component: React.ReactElement;
  Buttons?: React.ReactElement;
}

function ReusableDialogBox({ title, DialogTriggerButton, Component, Buttons }: InputProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{DialogTriggerButton}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        {Component}

        {Buttons && <DialogFooter>{Buttons}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}

export default ReusableDialogBox;
