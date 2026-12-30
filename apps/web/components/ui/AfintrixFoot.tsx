import { useIsEmbed } from "@calcom/embed-core/embed-iframe";

export const COPYRIGHT = "Copyright © 2026 Afintrix Advisory Analytics · Powered by Afintrix";

/** Inside the page shell. */
export const AfintrixFoot = () => <footer className="afx-foot afx-foot--in">{COPYRIGHT}</footer>;

/** Around pages without a shell. It steps back when the page already carries a footer. */
export function AfintrixPage({ children }: { children: React.ReactNode }) {
  const isEmbed = useIsEmbed();
  if (isEmbed) return <>{children}</>;
  return (
    <div className="afx-public">
      {children}
      <footer className="afx-foot afx-foot--out">{COPYRIGHT}</footer>
    </div>
  );
}
