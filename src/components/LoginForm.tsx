import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from '@tanstack/react-router'
import { toast } from 'sonner'
import { Card, CardContent } from './ui/card'
import { authClient } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'

const loginSchema = z.object({
  email: z.string().email({ message: 'Email tidak valid' }),
  password: z.string().min(8, { message: 'Password minimal 8 karakter' }),
})

type LoginFormValues = z.infer<typeof loginSchema>

interface LoginFormProps {
  role: 'kd' | 'kk'
}

export function LoginForm({ role }: LoginFormProps) {
  const router = useRouter()

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const { data } = await authClient.signIn.email({
        email: values.email,
        password: values.password
      })

      const userRole = data?.user.role;

      if (userRole !== role) {
        await authClient.signOut();
        toast.error(role === "kd" ? "Akun yang anda masukkan bukan akun kepala desa" : "Akun yang anda masukkan bukan akun kepala keluarga")
        return;
      }

      router.navigate({
        to: userRole === "kd" ? "/dashboard/kd" : "/dashboard/kk"
      })

      toast.success("Login berhasil")
    } catch (error) {
      toast.error("Login gagal")
      console.error("Error saat login: ", error)
    }
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {/* Email Field */}
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Email Address</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="email"
                  placeholder="contoh@email.com"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError className='text-xs text-start' errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {/* Password Field */}
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="password"
                  placeholder="Masukan password kamu"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError className='text-xs text-start' errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className={"w-full"}
          >
            {form.formState.isSubmitting
              ? 'Masuk...'
              : role === 'kd'
                ? 'Masuk sebagai Kepala Desa'
                : 'Masuk sebagai Kepala Rumah'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}