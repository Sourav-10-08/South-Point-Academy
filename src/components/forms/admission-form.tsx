"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { admissionSchema, type AdmissionInput } from "@/lib/validations";
import { submitAdmission } from "@/lib/actions/public";
import { CLASS_OPTIONS } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function AdmissionForm() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AdmissionInput>({
    resolver: zodResolver(admissionSchema),
    defaultValues: {
      student_name: "",
      parent_name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const classValue = watch("class_applied");

  async function onSubmit(values: AdmissionInput) {
    setSubmitting(true);
    const fd = new FormData();
    Object.entries(values).forEach(([k, v]) => fd.append(k, v ?? ""));
    const result = await submitAdmission(null, fd);
    setSubmitting(false);
    toast({
      title: result.success ? "Application submitted" : "Please check the form",
      description: result.message,
      variant: result.success ? "success" : "destructive",
    });
    if (result.success) reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="student_name">Student Name *</Label>
          <Input id="student_name" {...register("student_name")} />
          {errors.student_name && (
            <p className="text-xs text-destructive">
              {errors.student_name.message}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="parent_name">Parent / Guardian Name *</Label>
          <Input id="parent_name" {...register("parent_name")} />
          {errors.parent_name && (
            <p className="text-xs text-destructive">
              {errors.parent_name.message}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" {...register("email")} />
          {errors.email && (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone *</Label>
          <Input id="phone" type="tel" {...register("phone")} />
          {errors.phone && (
            <p className="text-xs text-destructive">{errors.phone.message}</p>
          )}
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="class_applied">Class Applied For *</Label>
          <Select
            value={classValue}
            onValueChange={(v) =>
              setValue("class_applied", v as AdmissionInput["class_applied"], {
                shouldValidate: true,
              })
            }
          >
            <SelectTrigger id="class_applied">
              <SelectValue placeholder="Select a class" />
            </SelectTrigger>
            <SelectContent>
              {CLASS_OPTIONS.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.class_applied && (
            <p className="text-xs text-destructive">
              {errors.class_applied.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Message (optional)</Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="Tell us anything we should know..."
          {...register("message")}
        />
      </div>

      <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Submit Application
          </>
        )}
      </Button>
    </form>
  );
}
