"use client";

import * as React from "react";
import { Eye, Loader2 } from "lucide-react";
import type { Admission } from "@/lib/database.types";
import type { AdmissionStatus } from "@/lib/constants";
import { ADMISSION_STATUSES } from "@/lib/constants";
import { updateAdmissionStatus } from "@/lib/actions/admissions";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function AdmissionStatusSelect({
  id,
  status,
}: {
  id: string;
  status: AdmissionStatus;
}) {
  const { toast } = useToast();
  const [pending, startTransition] = React.useTransition();
  const [value, setValue] = React.useState<AdmissionStatus>(status);

  function onChange(next: string) {
    const nextStatus = next as AdmissionStatus;
    setValue(nextStatus);
    startTransition(async () => {
      const result = await updateAdmissionStatus(id, nextStatus);
      toast({
        title: result.success ? "Updated" : "Error",
        description: result.message,
        variant: result.success ? "success" : "destructive",
      });
      if (!result.success) setValue(status);
    });
  }

  return (
    <div className="flex items-center gap-2">
      <Select value={value} onValueChange={onChange} disabled={pending}>
        <SelectTrigger className="h-9 w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ADMISSION_STATUSES.map((s) => (
            <SelectItem key={s} value={s}>
              {s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {pending && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
    </div>
  );
}

export function AdmissionDetailsDialog({ admission }: { admission: Admission }) {
  const rows: [string, string][] = [
    ["Student Name", admission.student_name],
    ["Parent / Guardian", admission.parent_name],
    ["Email", admission.email],
    ["Phone", admission.phone],
    ["Class Applied", admission.class_applied],
    ["Status", admission.status],
    ["Submitted", formatDateLong(admission.created_at)],
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="View application">
          <Eye className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Admission Application</DialogTitle>
        </DialogHeader>
        <dl className="divide-y text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="grid grid-cols-3 gap-2 py-2.5">
              <dt className="font-medium text-muted-foreground">{label}</dt>
              <dd className="col-span-2 break-words">{value}</dd>
            </div>
          ))}
          {admission.message && (
            <div className="py-2.5">
              <dt className="mb-1 font-medium text-muted-foreground">Message</dt>
              <dd className="whitespace-pre-wrap">{admission.message}</dd>
            </div>
          )}
        </dl>
      </DialogContent>
    </Dialog>
  );
}
