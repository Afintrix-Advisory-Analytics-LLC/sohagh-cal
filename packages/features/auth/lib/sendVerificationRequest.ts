import { readFileSync } from "node:fs";
import Handlebars from "handlebars";
import { afintrixMessage } from "@calcom/emails/lib/afintrixEmail";
import type { SendVerificationRequestParams } from "next-auth/providers/email";
import type { TransportOptions } from "nodemailer";
import nodemailer from "nodemailer";
import path from "node:path";

import { APP_NAME, EMAIL_FROM_NAME, WEBAPP_URL } from "@calcom/lib/constants";
import { serverConfig } from "@calcom/lib/serverConfig";

const transporter = nodemailer.createTransport<TransportOptions>({
  ...(serverConfig.transport as TransportOptions),
} as TransportOptions);

const sendVerificationRequest = async ({
  identifier,
  url,
}: Pick<SendVerificationRequestParams, "identifier" | "url">) => {
  const emailsDir = path.resolve(process.cwd(), "..", "..", "packages/emails", "templates");
  const originalUrl = new URL(url);
  const webappUrl = new URL(process.env.NEXTAUTH_URL || WEBAPP_URL);
  if (originalUrl.origin !== webappUrl.origin) {
    url = url.replace(originalUrl.origin, webappUrl.origin);
  }
  const emailFile = readFileSync(path.join(emailsDir, "confirm-email.html"), {
    encoding: "utf8",
  });
  const emailTemplate = Handlebars.compile(emailFile);
  // async transporter
  transporter.sendMail(
    afintrixMessage(
      {
    from: `${process.env.EMAIL_FROM}` || APP_NAME,
    to: identifier,
    subject: "Your Afintrix sign-in link",
    html: emailTemplate({
      base_url: WEBAPP_URL,
      signin_url: url,
      email: identifier,
    }),
      },
      "VERIFY_EMAIL",
      EMAIL_FROM_NAME
    )
  );
};

export default sendVerificationRequest;
