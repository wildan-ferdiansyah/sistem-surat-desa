"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarIcon,
  ChevronRight,
  ChevronLeft,
  Check,
  Loader2,
  FileTerminal,
} from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function FormRegistrasi() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // State untuk semua field (User & Warga)
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "WARGA",
    nama: "",
    nik: "",
    no_hp: "",
    alamat: "",
    tgl_lahir: undefined as Date | undefined,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (value: string) => {
    setFormData({ ...formData, role: value });
  };

  const handleDateChange = (date: Date | undefined) => {
    setFormData({ ...formData, tgl_lahir: date });
  };

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => s - 1);

  const handleSubmit = async () => {
    setIsLoading(true);
    console.log("Data dikirim:", formData);
    // Simulasi delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    alert("Berhasil disimpan!");
  };

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-lg border-t-4 border-t-cyan-600">
      <CardHeader>
        <div className="flex justify-between items-center mb-4">
          {[1, 2].map((item) => (
            <div key={item} className="flex items-center">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors",
                  step >= item
                    ? "bg-cyan-600 text-white"
                    : "bg-slate-200 text-slate-500",
                )}
              >
                {step > item ? <Check className="w-4 h-4" /> : item}
              </div>
              {item < 2 && (
                <div
                  className={cn(
                    "w-20 h-1 mx-2",
                    step > item ? "bg-cyan-600" : "bg-slate-200",
                  )}
                />
              )}
            </div>
          ))}
        </div>
        <CardTitle>Registrasi Akun Warga </CardTitle>
        <CardDescription>Langkah {step} dari 3</CardDescription>
      </CardHeader>

      <CardContent className="min-h-87.5">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-4"
            >
              <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="off"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="budi@gmail.com"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="********"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-4"
            >
              <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="nama">Nama Lengkap</Label>
                  <Input
                    id="nama"
                    name="nama"
                    autoComplete="off"
                    placeholder="Masukkan nama lengkap"
                    value={formData.nama}
                    onChange={handleChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="nik">NIK</Label>
                  <Input
                    id="nik"
                    name="nik"
                    autoComplete="off"
                    placeholder="Masukkan NIK (16 digit)"
                    value={formData.nik}
                    onChange={handleChange}
                    maxLength={16}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="no_hp">Nomor HP</Label>
                  <Input
                    id="no_hp"
                    name="no_hp"
                    autoComplete="off"
                    placeholder="Masukkan nomor HP"
                    maxLength={15}
                    value={formData.no_hp}
                    onChange={handleChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Tanggal Lahir</Label>
                  <Popover>
                    <PopoverTrigger
                      className={cn(
                        "flex h-9 w-full items-center rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm justify-start text-left font-normal",
                        !formData.tgl_lahir && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.tgl_lahir
                        ? format(formData.tgl_lahir, "PPP", { locale: id })
                        : "Pilih Tanggal"}
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={formData.tgl_lahir}
                        onSelect={handleDateChange}
                        disabled={(date) => date > new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="alamat">Alamat Lengkap</Label>
                <Input
                  id="alamat"
                  name="alamat"
                  autoComplete="off"
                  placeholder="Masukkan alamat lengkap"
                  className="w-full max-w-xl"
                  value={formData.alamat}
                  onChange={handleChange}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>

      <CardFooter className="flex justify-between border-t pt-6">
        <Button
          variant="ghost"
          onClick={handleBack}
          disabled={step === 1 || isLoading}
          className="cursor-pointer"
        >
          <ChevronLeft className="mr-2 h-4 w-4" /> Kembali
        </Button>

        {step < 2 ? (
          <Button onClick={handleNext} variant="cyan">
            Selanjutnya <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            className="bg-cyan-600 hover:bg-cyan-700 cursor-pointer"
            size={"lg"}
          >
            {isLoading ? (
              <Loader2 className="animate-spin h-4 w-4" />
            ) : (
              "Simpan Data"
            )}
            <FileTerminal className="ml-2 h-4 w-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
