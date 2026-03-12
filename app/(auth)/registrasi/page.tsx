import FormRegistrasi from "@/components/form/auth/form-registrasi";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Registrasi - Sistem Surat Desa",
}
export default function RegistrasiPage() {
  return (
    <div className="flex items-center justify-center lg:min-h-screen lg:pt-0 md:pt-4 ">
      <FormRegistrasi />
    </div>
  )
}