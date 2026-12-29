"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Image as ImageIcon, MapPin, Sparkles } from "lucide-react";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const partySchema = z.object({
  title: z.string().min(3, "Please add a party title."),
  description: z.string().min(20, "Description should be at least 20 characters."),
  partyType: z.string().min(1, "Select a party type."),
  city: z.string().min(2, "City is required."),
  area: z.string().min(2, "Area is required."),
  address: z.string().min(6, "Address is required."),
  startDate: z.string().min(1, "Choose a start date."),
  endDate: z.string().min(1, "Choose an end date."),
  maxGuests: z.number().min(2, "At least 2 guests are required."),
  minAge: z.number().min(18, "Minimum age must be 18 or above."),
  rules: z.string().min(5, "Please add a few house rules."),
  coverImageUrl: z.string().url("Use a valid image URL.").or(z.literal("")),
});

type PartyFormValues = z.infer<typeof partySchema>;

export function CreatePartyForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<PartyFormValues>({
    resolver: zodResolver(partySchema),
    defaultValues: {
      title: "",
      description: "",
      partyType: "House Party",
      city: "Mumbai",
      area: "Bandra",
      address: "",
      startDate: "",
      endDate: "",
      maxGuests: 30,
      minAge: 21,
      rules: "Respect the host, be kind, and arrive on time.",
      coverImageUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
    },
  });

  async function onSubmit(values: PartyFormValues) {
    setIsSubmitting(true);
    try {
      console.info("Submitting party", values);
      await new Promise((resolve) => setTimeout(resolve, 600));
      form.reset();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Party name</label>
          <Input {...form.register("title")} placeholder="Sunset Sessions" />
          {form.formState.errors.title ? (
            <p className="text-sm text-rose-300">{form.formState.errors.title.message}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Party type</label>
          <Select {...form.register("partyType")}>
            <option>House Party</option>
            <option>Birthday</option>
            <option>Rooftop</option>
            <option>Club Night</option>
            <option>Dinner</option>
            <option>Beach Party</option>
            <option>Pool Party</option>
            <option>College Party</option>
            <option>Game Night</option>
            <option>Other</option>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-200">Description</label>
        <Textarea {...form.register("description")} placeholder="Tell people what makes this night special." />
        {form.formState.errors.description ? (
          <p className="text-sm text-rose-300">{form.formState.errors.description.message}</p>
        ) : null}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Start date</label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input {...form.register("startDate")} type="date" className="pl-11" />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">End date</label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input {...form.register("endDate")} type="date" className="pl-11" />
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">City</label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input {...form.register("city")} className="pl-11" />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Area / neighborhood</label>
          <Input {...form.register("area")} placeholder="Bandra" />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-200">Address</label>
        <Input {...form.register("address")} placeholder="Exact address visible only to approved guests" />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Max guests</label>
          <Input
            {...form.register("maxGuests", { valueAsNumber: true })}
            type="number"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Minimum age</label>
          <Input
            {...form.register("minAge", { valueAsNumber: true })}
            type="number"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Visibility</label>
          <Select defaultValue="public">
            <option value="public">Public</option>
            <option value="private">Private</option>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-200">Party rules</label>
        <Textarea {...form.register("rules")} placeholder="No smoking, bring ID, etc." />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-200">Cover image URL</label>
        <div className="relative">
          <ImageIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input {...form.register("coverImageUrl")} className="pl-11" placeholder="https://example.com/cover.jpg" />
        </div>
      </div>

      <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-4 text-sm text-violet-100">
        <div className="flex items-center gap-2 font-medium">
          <Sparkles className="h-4 w-4" />
          Preview your event before publishing.
        </div>
        <p className="mt-2 text-violet-100/80">
          Public parties will show general city details, while private exact addresses stay visible only to approved guests.
        </p>
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Publishing..." : "Publish Party"}
      </Button>
    </form>
  );
}
