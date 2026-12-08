"use client";

import { type FormEvent } from "react";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const fields = [
  { name: "name", label: "Name", required: true, autocomplete: "name" },
  { name: "email", label: "Email", required: true, autocomplete: "email" },
  {
    name: "telephone",
    label: "Telephone",
    required: true,
    autocomplete: "tel",
  },
  { name: "fax", label: "FAX", required: false },
  {
    name: "country",
    label: "Country",
    required: true,
    autocomplete: "country-name",
  },
  {
    name: "city",
    label: "City",
    required: true,
    autocomplete: "address-level2",
  },
  { name: "subject", label: "Subject", required: true },
];

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Telephone: ${formData.get("telephone")}`,
      `FAX: ${formData.get("fax") || "Not provided"}`,
      `Country: ${formData.get("country")}`,
      `City: ${formData.get("city")}`,
      "",
      String(formData.get("message")),
    ].join("\n");
    const subject = String(formData.get("subject"));

    window.location.href = `mailto:customerservice@moneyfex.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <Label
              htmlFor={field.name}
              className="text-sm font-semibold text-foreground"
            >
              {field.label}
              {field.required && (
                <span className="ml-1 text-destructive" aria-hidden="true">
                  *
                </span>
              )}
            </Label>
            <Input
              id={field.name}
              name={field.name}
              type={
                field.name === "email"
                  ? "email"
                  : field.name === "telephone"
                    ? "tel"
                    : "text"
              }
              autoComplete={field.autocomplete}
              required={field.required}
              className="h-12 rounded-xl border-border bg-background px-4 shadow-none focus-visible:border-primary focus-visible:ring-primary/20"
            />
          </div>
        ))}
        <div className="space-y-2 sm:col-span-2">
          <Label
            htmlFor="message"
            className="text-sm font-semibold text-foreground"
          >
            Message
            <span className="ml-1 text-destructive" aria-hidden="true">
              *
            </span>
          </Label>
          <Textarea
            id="message"
            name="message"
            required
            rows={5}
            className="min-h-36 resize-y rounded-xl border-border bg-background px-4 shadow-none focus-visible:border-primary focus-visible:ring-primary/20"
          />
        </div>
      </div>

      <div>
        <Button type="submit" size="lg">
          Send
          <Send className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
