"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

// Form Schema
const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  whatsapp: z.string().min(10, "WhatsApp number must be at least 10 digits"),
  address: z.string().min(5, "Address is required"),
  dob: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Invalid Date of Birth",
  }),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  anniversary: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface CustomPieceModalProps {
  open: boolean;
  onClose: () => void;
  product?: any;
}

export default function CustomPieceModal({ open, onClose, product }: CustomPieceModalProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      whatsapp: "",
      address: "",
      dob: "",
      email: "",
      anniversary: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, productTitle: product?.title }),
      });

      if (!response.ok) throw new Error("Failed to send request");

      toast({
        title: "Request Sent!",
        description: "We'll get back to you shortly.",
        duration: 5000,
      });
      form.reset();
      onClose();
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl relative flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
            <h2 className="text-2xl font-playfair font-medium text-gray-900">
              Request Custom Piece
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Form */}
          <div className="p-6 space-y-4">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              
              {/* Name */}
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Name <span className="text-red-500">*</span>
                </label>
                <Input
                  {...form.register("name")}
                  placeholder="Your Name"
                  className="font-montserrat"
                />
                {form.formState.errors.name && (
                  <p className="text-xs text-red-500">{form.formState.errors.name.message}</p>
                )}
              </div>

              {/* Grid for Phones */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <Input
                    {...form.register("phone")}
                    placeholder="Phone Number"
                    type="tel"
                  />
                  {form.formState.errors.phone && (
                    <p className="text-xs text-red-500">{form.formState.errors.phone.message}</p>
                  )}
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <Input
                    {...form.register("whatsapp")}
                    placeholder="WhatsApp Number"
                    type="tel"
                  />
                  {form.formState.errors.whatsapp && (
                    <p className="text-xs text-red-500">{form.formState.errors.whatsapp.message}</p>
                  )}
                </div>
              </div>

              {/* Address */}
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Address <span className="text-red-500">*</span>
                </label>
                <Input
                  {...form.register("address")}
                  placeholder="Your Address"
                />
                {form.formState.errors.address && (
                  <p className="text-xs text-red-500">{form.formState.errors.address.message}</p>
                )}
              </div>

               {/* DOB & Anniversary */}
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <Input
                    {...form.register("dob")}
                    type="date"
                  />
                  {form.formState.errors.dob && (
                    <p className="text-xs text-red-500">{form.formState.errors.dob.message}</p>
                  )}
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Anniversary <span className="text-gray-400">(Optional)</span>
                  </label>
                  <Input
                    {...form.register("anniversary")}
                    type="date"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Email <span className="text-gray-400">(Optional)</span>
                </label>
                <Input
                  {...form.register("email")}
                  placeholder="email@example.com"
                  type="email"
                />
                {form.formState.errors.email && (
                  <p className="text-xs text-red-500">{form.formState.errors.email.message}</p>
                )}
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-black text-white hover:bg-gray-800 uppercase tracking-widest py-6"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Submit Request"
                  )}
                </Button>
              </div>

            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
