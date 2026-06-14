"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Pencil, Plus } from "lucide-react";
import { teacherSchema, type TeacherInput } from "@/lib/validations";
import { createTeacher, updateTeacher } from "@/lib/actions/teachers";
import type { Teacher } from "@/lib/database.types";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function TeacherFormDialog({ teacher }: { teacher?: Teacher }) {
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const isEdit = Boolean(teacher);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TeacherInput>({
    resolver: zodResolver(teacherSchema),
    defaultValues: {
      name: teacher?.name ?? "",
      qualification: teacher?.qualification ?? "",
      experience: teacher?.experience ?? "",
      subject: teacher?.subject ?? "",
      bio: teacher?.bio ?? "",
      photo: teacher?.photo ?? "",
      display_order: teacher?.display_order ?? 0,
    },
  });

  async function onSubmit(values: TeacherInput) {
    setPending(true);
    const fd = new FormData();
    if (teacher) fd.append("id", teacher.id);
    Object.entries(values).forEach(([k, v]) => fd.append(k, String(v ?? "")));
    const result = isEdit
      ? await updateTeacher(null, fd)
      : await createTeacher(null, fd);
    setPending(false);

    toast({
      title: result.success ? "Saved" : "Error",
      description: result.message,
      variant: result.success ? "success" : "destructive",
    });
    if (result.success) {
      setOpen(false);
      if (!isEdit) reset();
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {isEdit ? (
          <Button variant="ghost" size="icon" aria-label="Edit teacher">
            <Pencil className="h-4 w-4" />
          </Button>
        ) : (
          <Button>
            <Plus className="h-4 w-4" /> Add Teacher
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Teacher" : "Add Teacher"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="t-name">Name *</Label>
            <Input id="t-name" {...register("name")} />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="t-subject">Subject *</Label>
              <Input id="t-subject" {...register("subject")} />
              {errors.subject && (
                <p className="text-xs text-destructive">
                  {errors.subject.message}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="t-exp">Experience *</Label>
              <Input id="t-exp" placeholder="e.g. 10 years" {...register("experience")} />
              {errors.experience && (
                <p className="text-xs text-destructive">
                  {errors.experience.message}
                </p>
              )}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="t-qual">Qualification *</Label>
            <Input id="t-qual" {...register("qualification")} />
            {errors.qualification && (
              <p className="text-xs text-destructive">
                {errors.qualification.message}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="t-photo">Photo URL</Label>
            <Input id="t-photo" placeholder="https://..." {...register("photo")} />
            {errors.photo && (
              <p className="text-xs text-destructive">{errors.photo.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="t-bio">Short Bio</Label>
            <Textarea id="t-bio" rows={3} {...register("bio")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="t-order">Display Order</Label>
            <Input
              id="t-order"
              type="number"
              {...register("display_order")}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={pending}>
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              {isEdit ? "Save Changes" : "Add Teacher"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
