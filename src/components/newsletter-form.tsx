"use client";

import * as React from "react";
import { useFormStatus } from "react-dom";
import { Send } from "lucide-react";
import { subscribeNewsletter } from "@/lib/actions/public";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="accent" disabled={pending} aria-label="Subscribe">
      <Send className="h-4 w-4" />
      <span className="sr-only sm:not-sr-only">
        {pending ? "..." : "Subscribe"}
      </span>
    </Button>
  );
}

export function NewsletterForm() {
  const { toast } = useToast();
  const formRef = React.useRef<HTMLFormElement>(null);

  async function action(formData: FormData) {
    const result = await subscribeNewsletter(null, formData);
    toast({
      title: result.success ? "Subscribed" : "Oops",
      description: result.message,
      variant: result.success ? "success" : "destructive",
    });
    if (result.success) formRef.current?.reset();
  }

  return (
    <form ref={formRef} action={action} className="flex gap-2">
      <Input
        type="email"
        name="email"
        required
        placeholder="Your email address"
        className="bg-white/10 text-white placeholder:text-white/50 border-white/20"
        aria-label="Email address"
      />
      <SubmitButton />
    </form>
  );
}
