import type { TFunction } from "i18next";

import { APP_NAME, SENDER_NAME, SUPPORT_MAIL_ADDRESS } from "@calcom/lib/constants";

import { BaseEmailHtml } from "../components";

export type MonthlyDigestEmailData = {
  language: TFunction;
  Created: number;
  Completed: number;
  Rescheduled: number;
  Cancelled: number;
  mostBookedEvents: {
    eventTypeId?: number | null;
    eventTypeName?: string | null;
    count?: number | null;
  }[];
  membersWithMostBookings: {
    userId: number | null;
    user: {
      id: number;
      name: string | null;
      email: string;
      avatar: string | null;
      username: string | null;
    };
    count: number;
  }[];
  admin: { email: string; name: string };
  team: { name: string; id: number };
};

export const MonthlyDigestEmail = (
  props: MonthlyDigestEmailData & Partial<React.ComponentProps<typeof BaseEmailHtml>>
) => {
  const cell = { padding: "10px 0", borderBottom: "1px solid #C8D1F5" };
  const Counts = ({ rows }: { rows: [string, number | null | undefined][] }) => (
    <table
      role="presentation"
      width="100%"
      cellPadding="0"
      cellSpacing="0"
      border={0}
      style={{ margin: "0 0 24px 0", fontFamily: "Poppins, Arial, Helvetica, sans-serif", fontSize: "16px" }}>
      <tbody>
        {rows.map(([label, count], index) => (
          <tr key={index}>
            <td style={cell}>{label}</td>
            <td align="right" style={{ ...cell, fontWeight: 700, color: "#1E39D6" }}>
              {count ?? 0}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
  const EventsDetails = () => (
    <Counts
      rows={[
        [props.language("events_created"), props.Created],
        [props.language("completed"), props.Completed],
        [props.language("rescheduled"), props.Rescheduled],
        [props.language("cancelled"), props.Cancelled],
      ]}
    />
  );

  return (
    <BaseEmailHtml subject={props.language("your_monthly_digest")}>
      <div>
        <p style={{ fontWeight: "normal", fontSize: "16px", lineHeight: "24px" }}>
          {props.language("hi_user_name", { name: props.admin.name })}!
        </p>
        <p style={{ fontWeight: "normal", fontSize: "16px", lineHeight: "24px" }}>
          {props.language("summary_of_events_for_your_team_for_the_last_30_days", {
            teamName: props.team.name,
          })}
        </p>
        <EventsDetails />
        <h2>{props.language("most_popular_events")}</h2>
        <Counts rows={(props.mostBookedEvents ?? []).map((ev) => [ev.eventTypeName ?? "", ev.count])} />
        <h2>{props.language("most_booked_members")}</h2>
        <Counts rows={(props.membersWithMostBookings ?? []).map((it) => [it.user.name ?? "", it.count])} />
      </div>
      <div style={{ lineHeight: "6px" }}>
        <p style={{ fontWeight: 400, lineHeight: "24px" }}>
          <>
            {props.language("happy_scheduling")}, <br />
            <a
              href={`mailto:${SUPPORT_MAIL_ADDRESS}`}
              style={{ color: "#1E39D6" }}
              target="_blank"
              rel="noreferrer">
              <>{props.language("the_calcom_team", { companyName: SENDER_NAME })}</>
            </a>
          </>
        </p>
      </div>
    </BaseEmailHtml>
  );
};
