import type { BodyHeadType } from "./EmailSchedulingBodyHeader";

// Only the text of the email. The Afintrix layout is put around it just before it is sent (lib/afintrixEmail.ts).
export const BaseEmailHtml = (props: {
  children: React.ReactNode;
  callToAction?: React.ReactNode;
  subject: string;
  title?: string;
  subtitle?: React.ReactNode;
  headerType?: BodyHeadType;
  hideLogo?: boolean;
}) => (
  <html>
    <body data-afintrix="1">
      {props.title && <h1>{props.title}</h1>}
      {props.subtitle && <p>{props.subtitle}</p>}
      {props.children}
      {props.callToAction && <div>{props.callToAction}</div>}
    </body>
  </html>
);
