"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Pencil, Plus } from "lucide-react";
import { eventSchema, type EventInput } from "@/lib/validations";
import { createEvent, updateEvent } from "@/lib/actions/events";
import type { EventRow } from "@/lib/database.types";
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

export function EventFormDialog({ event }: { event?: EventRow }) {
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const isEdit = Boolean(event);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EventInput>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: event?.title ?? "",
      description: event?.description ?? "",
      location: event?.location ?? "",
      event_date: event?.event_date ?? "",
      image: event?.image ?? "",
    },
  });

  async function onSubmit(values: EventInput) {
    setPending(true);
    const fd = new FormData();
    if (event) fd.append("id", event.id);
    Object.entries(values).forEach(([k, v]) => fd.append(k, String(v ?? "")));
    const result = isEdit
      ? await updateEvent(null, fd)
      : await createEvent(null, fd);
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
          <Button variant="ghost" size="icon" aria-label="Edit event">
            <Pencil className="h-4 w-4" />
          </Button>
        ) : (
          <Button>
            <Plus className="h-4 w-4" /> Add Event
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Event" : "Add Event"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="e-title">Title *</Label>
            <Input id="e-title" {...register("title")} />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="e-date">Event Date *</Label>
              <Input id="e-date" type="date" {...register("event_date")} />
              {errors.event_date && (
                <p className="text-xs text-destructive">
                  {errors.event_date.message}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="e-loc">Location</Label>
              <Input id="e-loc" {...register("location")} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="e-image">Image URL</Label>
            <Input id="e-image" placeholder="https://..." {...register("image")} />
            {errors.image && (
              <p className="text-xs text-destructive">{errors.image.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="e-desc">Description *</Label>
            <Textarea id="e-desc" rows={5} {...register("description")} />
            {errors.description && (
              <p className="text-xs text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={pending}>
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              {isEdit ? "Save Changes" : "Add Event"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
