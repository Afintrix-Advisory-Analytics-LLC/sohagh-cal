"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

import { WEBSITE_URL } from "@calcom/lib/constants";
import { useLocale } from "@calcom/lib/hooks/useLocale";
import { Button } from "@calcom/ui/components/button";

export function NotFound(_props: { host: string }) {
  const { t } = useLocale();
  const pathname = usePathname() ?? "";
  const heading = pathname.startsWith("/booking") ? "Booking Not Found" : t("page_doesnt_exist");

  useLayoutEffect(() => {
    window.CalComPageStatus = "404";
  }, []);

  return (
    <div className="flex items-center justify-center px-4 py-16" data-testid="404-page">
      <main className="bg-default border-subtle w-full max-w-xl rounded-lg border p-8 text-center">
        <p className="text-subtle text-[11px] font-semibold uppercase tracking-[.08em]">{t("error_404")}</p>
        <h1 className="font-cal text-emphasis mt-2 text-2xl font-semibold">{heading}</h1>
        <p className="text-default mb-6 mt-2 text-sm">{t("check_spelling_mistakes_or_go_back")}</p>
        <Button href={WEBSITE_URL}>{t("go_back_home")}</Button>
      </main>
    </div>
  );
}
