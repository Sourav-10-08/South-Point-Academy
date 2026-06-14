"use client";

import * as React from "react";
import { Check, Eye, Loader2, Undo2 } from "lucide-react";
import type { ContactMessage } from "@/lib/database.types";
import { markMessageRead } from "@/lib/actions/messages";
import { formatDateLong } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function MessageReadToggle({
  id,
  isRead,
}: {
  id: string;
  isRead: boolean;
}) {
  const { toast } = useToast();
  const [pending, startTransition] = React.useTransition();

  function toggle() {
    startTransition(async () => {
      const result = await markMessageRead(id, !isRead);
      if (!result.success) {
        toast({
          title: "Error",
          description: result.message,
          variant: "destructive",
        });
      }
    });
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      disabled={pending}
      aria-label={isRead ? "Mark as unread" : "Mark as read"}
      title={isRead ? "Mark as unread" : "Mark as read"}
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : isRead ? (
        <Undo2 className="h-4 w-4" />
      ) : (
        <Check className="h-4 w-4 text-emerald-600" />
      )}
    </Button>
  );
}

export function MessageDetailsDialog({ message }: { message: ContactMessage }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="View message">
          <Eye className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Message from {message.name}</DialogTitle>
        </DialogHeader>
        <div className="space-y-2 text-sm">
          <p>
            <span className="text-muted-foreground">Email: </span>
            <a href={`mailto:${message.email}`} className="text-secondary hover:underline">
              {message.email}
            </a>
          </p>
          {message.phone && (
            <p>
              <span className="text-muted-foreground">Phone: </span>
              {message.phone}
            </p>
          )}
          <p className="text-muted-foreground">
            {formatDateLong(message.created_at)}
          </p>
          <div className="mt-3 rounded-lg bg-muted p-4 leading-relaxed whitespace-pre-wrap">
            {message.message}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
