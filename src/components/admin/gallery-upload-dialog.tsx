"use client";

import * as React from "react";
import { Loader2, Plus } from "lucide-react";
import { createGalleryImage } from "@/lib/actions/gallery";
import { GALLERY_CATEGORIES } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function GalleryUploadDialog() {
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const [category, setCategory] = React.useState<string>(GALLERY_CATEGORIES[0]);
  const formRef = React.useRef<HTMLFormElement>(null);

  async function action(formData: FormData) {
    formData.set("category", category);
    setPending(true);
    const result = await createGalleryImage(null, formData);
    setPending(false);
    toast({
      title: result.success ? "Uploaded" : "Error",
      description: result.message,
      variant: result.success ? "success" : "destructive",
    });
    if (result.success) {
      setOpen(false);
      formRef.current?.reset();
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4" /> Add Image
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Gallery Image</DialogTitle>
          <DialogDescription>
            Upload a file or provide an image URL.
          </DialogDescription>
        </DialogHeader>
        <form ref={formRef} action={action} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="g-title">Title *</Label>
            <Input id="g-title" name="title" required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="g-category">Category *</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="g-category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {GALLERY_CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="g-file">Upload Image</Label>
            <Input id="g-file" name="file" type="file" accept="image/*" />
          </div>
          <div className="relative text-center text-xs text-muted-foreground">
            <span className="bg-background px-2">or</span>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="g-url">Image URL</Label>
            <Input id="g-url" name="image_url" placeholder="https://..." />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={pending}>
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              Add Image
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
