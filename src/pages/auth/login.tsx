import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link, useNavigate, useSearchParams } from "react-router"
import { ArrowRight, Info, Lock, Mail, ShieldAlert, TriangleAlert } from "lucide-react"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { PasswordField, TextField } from "@/components/form/fields"
import { AuthCard, AuthNotice, AuthScreen, AuthSubmit } from "@/components/auth/auth-screen"
import { BrandStory } from "@/components/auth/brand-story"
import { brand } from "@/config/brand"
import { useAuth } from "@/lib/auth/context"
import { signIn } from "@/lib/auth/auth-service"
import { AuthError } from "@/lib/auth/types"
import { portalLoginSchema, type PortalLoginValues } from "./schemas"

/** Why the visitor was sent back here, set by the guard or by signing out. */
const reasons: Record<string, string> = {
  expired: "Your session has expired. Please sign in again.",
  "signed-out": "You have been signed out.",
  reset: "Password updated. Sign in with your new password.",
}

/** Where "Remember me" keeps the last e-mail, so a personal tablet opens with it filled in */
const LAST_USERNAME = "evita.last-username"

function rememberedUsername() {
  try {
    return localStorage.getItem(LAST_USERNAME)
  } catch {
    return null
  }
}

/**
 * Sign in — step 1 of 2.
 *
 * The ELPREMAR signs in with the work e-mail OCC onboarded them with; the
 * one-time code that follows is the same Cognito flow the OCC console uses.
 * There is no way to create an account from here — only the control centre can.
 */
export function LoginPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { setChallenge } = useAuth()
  const [error, setError] = useState<string | null>(null)

  const next = params.get("next") ?? undefined
  const reason = reasons[params.get("reason") ?? ""]
  const { login } = brand

  const form = useForm<PortalLoginValues>({
    resolver: zodResolver(portalLoginSchema),
    defaultValues: {
      // Empty unless this tablet remembered the last engineer who signed in
      identifier: rememberedUsername() ?? "",
      password: "",
      remember: rememberedUsername() !== null,
    },
  })

  async function onSubmit(values: PortalLoginValues) {
    setError(null)
    try {
      setChallenge(await signIn(values.identifier, values.password, next))
      try {
        if (values.remember) localStorage.setItem(LAST_USERNAME, values.identifier.trim())
        else localStorage.removeItem(LAST_USERNAME)
      } catch {
        // Storage blocked: the field simply starts with the default next time
      }
      navigate("/login/verify", { state: { remember: values.remember } })
    } catch (e) {
      /*
       * Two of Cognito's answers are a next screen rather than a message, and
       * the first is on the path of every engineer's very first sign-in: OCC
       * creates the account on a temporary password. Showing either as an error
       * would leave them stuck on this screen.
       */
      const code = e instanceof AuthError ? e.code : ""

      if (code === "NewPasswordRequired") {
        navigate("/login/new-password", { state: { remember: values.remember, next } })
        return
      }
      if (code === "PasswordResetRequired") {
        navigate("/forgot-password", { state: { identifier: values.identifier } })
        return
      }

      setError(e instanceof AuthError ? e.message : "Sign in failed. Please try again.")
    }
  }

  return (
    <AuthScreen story={<BrandStory />}>
      <AuthCard title={login.heading} description={login.description}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          {error ? (
            <AuthNotice icon={<TriangleAlert className="size-4" />}>{error}</AuthNotice>
          ) : reason ? (
            <AuthNotice variant="info" icon={<Info className="size-4" />}>
              {reason}
            </AuthNotice>
          ) : null}

          <div className="space-y-4">
            <TextField
              control={form.control}
              name="identifier"
              label={login.identifierLabel}
              required
              type="email"
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder={login.identifierPlaceholder}
              startIcon={<Mail />}
              clearable
              inputClassName="h-12 text-base"
            />
            <PasswordField
              control={form.control}
              name="password"
              label="Password"
              required
              startIcon={<Lock />}
              placeholder="Enter your password"
            />
          </div>

          <div className="mt-3.5 flex items-center justify-between text-[0.95rem]">
            {/* The whole label is the hit area, not just the 20px box */}
            <Label htmlFor="remember" className="-my-2 flex min-h-11 cursor-pointer items-center gap-3 font-normal">
              <Checkbox
                id="remember"
                className="size-5"
                checked={form.watch("remember")}
                onCheckedChange={(v) => form.setValue("remember", v === true)}
              />
              Remember me
            </Label>
            <Link
              to="/forgot-password"
              className="-my-2 flex min-h-11 items-center text-primary underline-offset-4 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <AuthSubmit busy={form.formState.isSubmitting} className="mt-4">
            {form.formState.isSubmitting ? <Spinner /> : null}
            {login.submitLabel}
            {form.formState.isSubmitting ? null : <ArrowRight />}
          </AuthSubmit>

          <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-info-soft px-3 py-2.5 text-[0.8rem] leading-snug text-info-soft-foreground">
            <ShieldAlert className="mt-px size-4 shrink-0" />
            <span>
              <span className="block font-semibold">{login.notice.title}</span>
              {login.notice.body}
            </span>
          </div>
        </form>
      </AuthCard>
    </AuthScreen>
  )
}
