import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dispatch, ReactNode, SetStateAction } from "react"

export function DialogDemo({ isDialogOpen, setDialogOpen, onConfirm, onCancel }: { isDialogOpen: boolean, setDialogOpen: Dispatch<SetStateAction<boolean>>, onConfirm: () => void, onCancel: () => void }) {
  return (
    <Dialog open={isDialogOpen}>
      <form>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Confirm booking</DialogTitle>
            <DialogDescription>
              Please fill the following details to fill the booking
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1" name="name" defaultValue="Mohammad" />
            </Field>
            <Field>
              <Label htmlFor="phone-number">Phone number</Label>
              <Input id="phone-number" name="phone" defaultValue="07777777777" />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setDialogOpen(false);
              onCancel();
            }}>Cancel</Button>
            <Button type="submit" onClick={() => {
              setDialogOpen(false);
              onConfirm();
            }}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
