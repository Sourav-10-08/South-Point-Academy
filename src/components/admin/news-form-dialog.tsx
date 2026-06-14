"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Pencil, Plus } from "lucide-react";
import { newsSchema, type NewsInput } from "@/lib/validations";
import { createNews, updateNews } from "@/lib/actions/news";
import type { NewsRow } from "@/lib/database.types";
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

export function NewsFormDialog({ news }: { news?: NewsRow }) {
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const isEdit = Boolean(news);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsInput>({
    resolver: zodResolver(newsSchema),
    defaultValues: {
      title: news?.title ?? "",
      content: news?.content ?? "",
      excerpt: news?.excerpt ?? "",
      featured_image: news?.featured_image ?? "",
      is_notice: news?.is_notice ?? false,
    },
  });

  async function onSubmit(values: NewsInput) {
    setPending(true);
    const fd = new FormData();
    if (news) fd.append("id", news.id);
    fd.append("title", values.title);
    fd.append("content", values.content);
    fd.append("excerpt", values.excerpt ?? "");
    fd.append("featured_image", values.featured_image ?? "");
    fd.append("is_notice", values.is_notice ? "true" : "false");
    const result = isEdit
      ? await updateNews(null, fd)
      : await createNews(null, fd);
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
          <Button variant="ghost" size="icon" aria-label="Edit news">
            <Pencil className="h-4 w-4" />
          </Button>
        ) : (
          <Button>
            <Plus className="h-4 w-4" /> Add News
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit News" : "Publish News"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="n-title">Title *</Label>
            <Input id="n-title" {...register("title")} />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="n-image">Featured Image URL</Label>
            <Input id="n-image" placeholder="https://..." {...register("featured_image")} />
            {errors.featured_image && (
              <p className="text-xs text-destructive">
                {errors.featured_image.message}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="n-excerpt">Excerpt (optional)</Label>
            <Input id="n-excerpt" {...register("excerpt")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="n-content">Content *</Label>
            <Textarea id="n-content" rows={6} {...register("content")} />
            {errors.content && (
              <p className="text-xs text-destructive">
                {errors.content.message}
              </p>
            )}
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-input accent-[hsl(var(--secondary))]"
              {...register("is_notice")}
            />
            Pin to Notice Board
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={pending}>
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              {isEdit ? "Save Changes" : "Publish"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
