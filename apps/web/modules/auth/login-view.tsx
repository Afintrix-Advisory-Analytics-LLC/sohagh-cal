"use client";

import { ErrorCode } from "@calcom/features/auth/lib/ErrorCode";
import { WEBAPP_URL } from "@calcom/lib/constants";
import { emailRegex } from "@calcom/lib/emailSchema";
import { getSafeRedirectUrl } from "@calcom/lib/getSafeRedirectUrl";
import { useCompatSearchParams } from "@calcom/lib/hooks/useCompatSearchParams";
import { useLocale } from "@calcom/lib/hooks/useLocale";
import { Icon } from "@calcom/ui/components/icon";
import { LastUsed, useLastUsed } from "@calcom/web/modules/auth/hooks/useLastUsed";
import BackupCode from "@components/auth/BackupCode";
import TwoFactor from "@components/auth/TwoFactor";
import AuthContainer from "@components/ui/AuthContainer";
import { AuthField } from "@components/ui/AuthField";
import { Button } from "@coss/ui/components/button";
import { Separator } from "@coss/ui/components/separator";
import { zodResolver } from "@hookform/resolvers/zod";
import type { inferSSRProps } from "@lib/types/inferSSRProps";
import type { getServerSideProps } from "@server/lib/auth/login/getServerSideProps";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";

interface LoginValues {
  email: string;
  password: string;
  totpCode: string;
  backupCode: string;
  csrfToken: string;
}

const MicrosoftIcon = () => (
  <img className="size-4" src="/microsoft-logo.svg" alt="" />
);

const GoogleIcon = () => (
  <img className="size-4" src="/google-icon-colored.svg" alt="" />
);

export type PageProps = inferSSRProps<typeof getServerSideProps>;
export default function Login({
  csrfToken,
  isGoogleLoginEnabled,
  isOutlookLoginEnabled,
  totpEmail,
}: PageProps) {
  const searchParams = useCompatSearchParams();
  const { t } = useLocale();
  const router = useRouter();
  const formSchema = z
    .object({
      email: z
        .string()
        .min(1, `${t("error_required_field")}`)
        .regex(emailRegex, `${t("enter_valid_email")}`),
      ...(totpEmail ? {} : { password: z.string().min(1, `${t("error_required_field")}`) }),
    })
    // Passthrough other fields like totpCode
    .passthrough();
  const methods = useForm<LoginValues>({ resolver: zodResolver(formSchema) });
  const { register, formState } = methods;
  const [twoFactorRequired, setTwoFactorRequired] = useState(!!totpEmail || false);
  const [twoFactorLostAccess, setTwoFactorLostAccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastUsed, setLastUsed] = useLastUsed();

  const errorMessages: { [key: string]: string } = {
    // [ErrorCode.SecondFactorRequired]: t("2fa_enabled_instructions"),
    // Don't leak information about whether an email is registered or not
    [ErrorCode.IncorrectEmailPassword]: t("incorrect_email_password"),
    [ErrorCode.IncorrectTwoFactorCode]: `${t("incorrect_2fa_code")} ${t("please_try_again")}`,
    [ErrorCode.InternalServerError]: `${t("something_went_wrong")} ${t("please_try_again_and_contact_us")}`,
    [ErrorCode.ThirdPartyIdentityProviderEnabled]: t("account_created_with_identity_provider"),
  };

  let callbackUrl = searchParams?.get("callbackUrl") || "";

  if (/"\//.test(callbackUrl)) callbackUrl = callbackUrl.substring(1);

  // If not absolute URL, make it absolute
  if (!/^https?:\/\//.test(callbackUrl)) {
    callbackUrl = `${WEBAPP_URL}/${callbackUrl}`;
  }

  const safeCallbackUrl = getSafeRedirectUrl(callbackUrl);

  callbackUrl = safeCallbackUrl || "";

  const onSubmit = async (values: LoginValues) => {
    setErrorMessage(null);
    // telemetry.event(telemetryEventTypes.login, collectPageParameters());
    const res = await signIn<"credentials">("credentials", {
      ...values,
      callbackUrl,
      redirect: false,
    });
    if (!res) setErrorMessage(errorMessages[ErrorCode.InternalServerError]);
    // we're logged in! let's do a hard refresh to the desired url
    else if (!res.error) {
      setLastUsed("credentials");
      router.push(callbackUrl);
    } else if (res.error === ErrorCode.SecondFactorRequired) setTwoFactorRequired(true);
    else if (res.error === ErrorCode.IncorrectBackupCode) setErrorMessage(t("incorrect_backup_code"));
    else if (res.error === ErrorCode.MissingBackupCodes) setErrorMessage(t("missing_backup_codes"));
    // fallback if error not found
    else setErrorMessage(errorMessages[res.error] || t("something_went_wrong"));
  };

  const showSocialLogin = isGoogleLoginEnabled || isOutlookLoginEnabled;

  return (
    <AuthContainer
      heading="Welcome back."
      text={twoFactorRequired ? "Confirm your identity to finish signing in." : "Sign in to your Afintrix workspace."}
      lead={twoFactorRequired ? undefined : "Access your Appointment Scheduling and Booking Management."}
      notice={twoFactorRequired ? undefined : "Authorized Afintrix users only."}>
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)} noValidate data-testid="login-form">
          <input defaultValue={csrfToken || undefined} type="hidden" hidden {...register("csrfToken")} />

          {!twoFactorRequired && (
            <>
              <AuthField
                id="email"
                type="email"
                label="Username"
                defaultValue={totpEmail || (searchParams?.get("email") as string)}
                placeholder="name@afintrix.com"
                autoComplete="username"
                autoFocus
                error={formState.errors.email?.message}
                {...register("email")}
              />
              <AuthField
                id="password"
                type="password"
                label="Password"
                autoComplete="current-password"
                error={formState.errors.password?.message}
                {...register("password")}
              />
              <div className="afx-a-row">
                <Link href="/auth/forgot-password">Forgot password?</Link>
              </div>
            </>
          )}

          {twoFactorRequired && (!twoFactorLostAccess ? <TwoFactor center /> : <BackupCode center />)}

          {errorMessage && (
            <p className="afx-a-msg afx-a-msg--error" role="alert">
              {errorMessage}
            </p>
          )}

          <button type="submit" disabled={formState.isSubmitting} className="afx-a-btn">
            {twoFactorRequired ? t("submit") : "Sign in"}
          </button>
        </form>

        {/* Two Factor Footer */}
        {twoFactorRequired && (
          <div className="mt-4 flex justify-center gap-4">
            {!totpEmail ? (
              <>
                <Button
                  variant="ghost"
                  onClick={() => {
                    if (twoFactorLostAccess) {
                      setTwoFactorLostAccess(false);
                      methods.setValue("backupCode", "");
                    } else {
                      setTwoFactorRequired(false);
                      methods.setValue("totpCode", "");
                    }
                    setErrorMessage(null);
                  }}>
                  <Icon name="arrow-left" className="mr-2 size-4" />
                  {t("go_back")}
                </Button>
                {!twoFactorLostAccess && (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setTwoFactorLostAccess(true);
                      setErrorMessage(null);
                      methods.setValue("totpCode", "");
                    }}>
                    <Icon name="lock" className="mr-2 size-4" />
                    {t("lost_access")}
                  </Button>
                )}
              </>
            ) : (
              <Button
                variant="ghost"
                onClick={() => {
                  window.location.replace("/");
                }}>
                {t("cancel")}
              </Button>
            )}
          </div>
        )}

        {/* Social Login Buttons */}
        {!twoFactorRequired && showSocialLogin && (
          <>
            {/* Divider */}
            <div className="my-6 flex items-center gap-4">
              <Separator className="flex-1" />
              <span className="text-sm text-subtle">{t("or").toLowerCase()}</span>
              <Separator className="flex-1" />
            </div>
            <div className="flex flex-col gap-2">
              {isGoogleLoginEnabled && (
                <Button
                  variant="outline"
                  className="w-full py-1"
                  disabled={formState.isSubmitting}
                  data-testid="google"
                  onClick={async (e) => {
                    e.preventDefault();
                    setLastUsed("google");
                    await signIn("google", {
                      callbackUrl,
                    });
                  }}>
                  <GoogleIcon />
                  <span>{t("signin_with_google")}</span>
                  {lastUsed === "google" && <LastUsed />}
                </Button>
              )}
              {isOutlookLoginEnabled && (
                <Button
                  variant="outline"
                  className="w-full py-1"
                  data-testid="microsoft"
                  onClick={async (e) => {
                    e.preventDefault();
                    setLastUsed("microsoft");
                    await signIn("azure-ad", {
                      callbackUrl,
                    });
                  }}>
                  <MicrosoftIcon />
                  <span>{t("signin_with_microsoft")}</span>
                  {lastUsed === "microsoft" && <LastUsed />}
                </Button>
              )}
            </div>
          </>
        )}

      </FormProvider>
    </AuthContainer>
  );
}
