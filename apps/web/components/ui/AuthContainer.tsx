import classNames from "classnames";

import Loader from "@components/Loader";

interface Props {
  footerText?: React.ReactNode | string;
  showLogo?: boolean;
  heading?: string;
  text?: string;
  lead?: string;
  notice?: string;
  loading?: boolean;
}

const CAPABILITIES = [
  "Custom booking pages and event types",
  "Calendar connections and conflict checks",
  "Custom booking questions for attendees",
  "Booking confirmations and email reminders",
  "Availability schedules and time zone conversion",
  "Meeting durations and location options",
  "Booking limits, notice periods, and buffer times",
  "Appointment rescheduling and cancellations",
];

const POLICIES = [
  ["Privacy Policy And Data Use Disclaimer", "privacy-policy-and-data-use-disclaimer"],
  ["Terms of Service", "terms-of-service-policy"],
  ["Cookies and Tracking Technologies", "cookies-and-tracking-technologies-policy"],
  ["Accessibility Statement", "accessibility-statement-policy"],
];

export default function AuthContainer(props: React.PropsWithChildren<Props>) {
  return (
    <div className="afx-a">
      <aside className="afx-a-brand">
        <div className="afx-a-pitch">
          <p className="afx-a-tagline">Financial Oversight, Governance, and Business Advisory Support</p>
          <div className="afx-a-app">
            <h2>Appointment Scheduling and Booking Management</h2>
            <p>Coordinate consultations and meetings with clients and team members.</p>
            <ul className="afx-a-caps">
              {CAPABILITIES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
      <main className="afx-a-main">
        <div className="afx-a-col">
          <img className="afx-a-logo" src="/afintrix/logo-full.png" alt="Afintrix" />
          {(props.heading || props.text) && (
            <div className="afx-a-intro">
              {props.heading && <h1>{props.heading}</h1>}
              {props.text && <p>{props.text}</p>}
            </div>
          )}
          {props.loading && (
            <div className="bg-cal-muted absolute z-50 flex h-screen w-full items-center">
              <Loader />
            </div>
          )}
          <div className="afx-a-card">
            {props.lead && <p className="afx-a-lead">{props.lead}</p>}
            {props.notice && <p className="afx-a-notice">{props.notice}</p>}
            <div className={classNames((props.lead || props.notice) && "afx-a-form")}>{props.children}</div>
          </div>
          {props.footerText && <div className="afx-a-extra">{props.footerText}</div>}
          <footer className="afx-a-foot">
            <p>Copyright &copy; 2026 Afintrix Advisory Analytics &middot; Powered by Afintrix</p>
            <nav aria-label="Policies">
              {POLICIES.map(([label, path]) => (
                <a key={path} href={`https://afintrix.com/${path}/`} target="_blank" rel="noreferrer">
                  {label}
                </a>
              ))}
            </nav>
          </footer>
        </div>
      </main>
    </div>
  );
}
