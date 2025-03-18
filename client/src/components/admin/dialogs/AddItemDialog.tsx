```tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { AddScheduleForm } from "../forms/AddScheduleForm";
import { AddProgramForm } from "../forms/AddProgramForm";
import { AddActivityForm } from "../forms/AddActivityForm";

type ItemType = "schedule" | "program" | "activity";

interface AddItemDialogProps {
  type: ItemType;
  title: string;
}

const formComponents = {
  schedule: AddScheduleForm,
  program: AddProgramForm,
  activity: AddActivityForm,
};

export function AddItemDialog({ type, title }: AddItemDialogProps) {
  const FormComponent = formComponents[type];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add {title}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New {title}</DialogTitle>
        </DialogHeader>
        <FormComponent />
      </DialogContent>
    </Dialog>
  );
}
```
