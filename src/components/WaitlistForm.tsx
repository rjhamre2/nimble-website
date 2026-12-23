import React, { useState, FormEvent } from "react";
import { z } from "zod";
import { Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { toast } from "../hooks/use-toast";

const schema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().email("Enter a valid business email").max(160),
  website: z
    .string()
    .trim()
    .min(3, "Enter your Shopify store URL")
    .max(200)
    .refine(
      (v) => /^([a-z0-9-]+\.)+[a-z]{2,}.*$/i.test(v.replace(/^https?:\/\//, "")),
      "Enter a valid URL or domain"
    ),
  volume: z.string().min(1, "Select your daily order volume"),
  message: z.string().max(1000, "Message is too long").optional(),
});

const WaitlistForm = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    website: "",
    volume: "",
    message: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);

    if (!parsed.success) {
      toast({
        title: "Please check your details",
        description: parsed.error.issues[0].message,
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("https://a804judny2.execute-api.us-east-1.amazonaws.com/auto/sendEmail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: parsed.data.fullName,
          businessEmail: parsed.data.email,
          brandWebsite: parsed.data.website,
          monthlyOrderVolume: parsed.data.volume,
          message: parsed.data.message,
          category: "AI Revenue & RTO Shield Early Access",
          timestamp: Date.now(),
        }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      setSuccess(true);
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please try again or write to us at contact@nimbleai.in.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl p-8 text-center bg-white border border-slate-200 shadow-sm animate-fadeUp">
        <div className="mx-auto w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" />
        </div>
        <h3 className="text-xl font-bold mb-2 text-slate-900">
          Thanks, we&apos;ve received your request
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          Someone from our team will email you within 2 hours to help connect your Shopify store and start your 14-day pilot.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl p-6 sm:p-8 space-y-5 bg-white border border-slate-200 shadow-sm"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="fullName" className="text-xs font-medium text-slate-700">
            Your name *
          </Label>
          <Input
            id="fullName"
            placeholder="Rohan Sharma"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            maxLength={80}
            className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-trust-500 focus:ring-1 focus:ring-trust-500"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-xs font-medium text-slate-700">
            Work email *
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="rohan@yourbrand.in"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            maxLength={160}
            className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-trust-500 focus:ring-1 focus:ring-trust-500"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="website" className="text-xs font-medium text-slate-700">
            Shopify store URL *
          </Label>
          <Input
            id="website"
            placeholder="yourbrand.in"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            maxLength={200}
            className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-trust-500 focus:ring-1 focus:ring-trust-500"
          />
        </div>
        <div className="space-y-1.5 flex flex-col justify-end">
          <Label className="text-xs font-medium text-slate-700">
            Daily orders *
          </Label>
          <Select
            value={form.volume}
            onValueChange={(v) => setForm({ ...form, volume: v })}
          >
            <SelectTrigger className="w-full bg-white border-slate-300 text-slate-900 text-sm focus:border-trust-500">
              <SelectValue placeholder="Select order volume" />
            </SelectTrigger>
            <SelectContent align="start" className="bg-white border border-slate-200 text-slate-900 shadow-lg">
              <SelectItem value="Under 50 orders/day" className="hover:bg-slate-100 cursor-pointer">
                Under 50 orders / day
              </SelectItem>
              <SelectItem value="50-200 orders/day" className="hover:bg-slate-100 cursor-pointer">
                50 – 200 orders / day
              </SelectItem>
              <SelectItem value="200-500 orders/day" className="hover:bg-slate-100 cursor-pointer">
                200 – 500 orders / day
              </SelectItem>
              <SelectItem value="500+ orders/day" className="hover:bg-slate-100 cursor-pointer">
                500+ orders / day
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message" className="text-xs font-medium text-slate-700">
          What would you like help with? (Optional)
        </Label>
        <Textarea
          id="message"
          placeholder="e.g. High COD returns on Shiprocket, or want to automate order tracking on WhatsApp."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          rows={2}
          className="resize-none bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-trust-500 focus:ring-1 focus:ring-trust-500"
        />
      </div>

      <Button
        type="submit"
        className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
          </>
        ) : (
          <>
            Request 14-day pilot <ArrowRight className="w-4 h-4" />
          </>
        )}
      </Button>

      <p className="text-center text-xs text-slate-500">
        No credit card required · Setup in 5 minutes
      </p>
    </form>
  );
};

export default WaitlistForm;
