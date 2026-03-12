import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import GoogleIcons from "@/components/utils/google-icons";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  return (
    <form className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold text-cyan-600">
            Login Akun SISDES
          </h1>
          <p className="text-sm text-balance text-muted-foreground">
            Masukan email dan password untuk masuk ke akun Anda.
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="budi@gmail.com"
            required
            autoComplete="off"
          />
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>
          </div>
          <Input
            id="password"
            type="password"
            required
            placeholder="********"
          />
        </Field>
        <Field>
          <Button type="submit" variant="cyan">
            Login
          </Button>
        </Field>
        <FieldSeparator>Atau lanjut dengan </FieldSeparator>
        <Field>
          {/* <Button variant="outline" type="button">
            <GoogleIcons />
            Login dengan Google
          </Button> */}
          <FieldDescription className="text-center">
            Belum punya akun?{" "}
            <a href="/registrasi" className="underline underline-offset-4">
              Daftar
            </a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
