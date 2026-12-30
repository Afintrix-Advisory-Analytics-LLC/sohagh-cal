const FONT = "Montserrat, Arial, Helvetica, sans-serif";

export const CallToAction = (props: {
  label: string;
  href?: string;
  secondary?: boolean;
  startIconName?: string;
  endIconName?: string;
}) => {
  const { label, href, secondary } = props;
  const style: React.CSSProperties = {
    display: "inline-block",
    padding: "14px 28px",
    fontFamily: FONT,
    fontSize: "15px",
    lineHeight: "18px",
    fontWeight: 700,
    color: secondary ? "#121CA4" : "#FFFFFF",
    textDecoration: "none",
  };
  return (
    <table
      role="presentation"
      cellPadding="0"
      cellSpacing="0"
      border={0}
      style={{ display: "inline-table", margin: "12px 12px 12px 0" }}>
      <tbody>
        <tr>
          <td
            {...{ bgcolor: secondary ? "#FFFFFF" : "#1E39D6" }}
            style={{
              backgroundColor: secondary ? "#FFFFFF" : "#1E39D6",
              border: secondary ? "1px solid #C8D1F5" : "1px solid #1E39D6",
              borderRadius: "4px",
            }}>
            {href ? (
              <a href={href} target="_blank" rel="noreferrer" data-keep="1" style={style}>
                {label}
              </a>
            ) : (
              <button
                type="submit"
                style={{ ...style, background: "transparent", border: "none", cursor: "pointer" }}>
                {label}
              </button>
            )}
          </td>
        </tr>
      </tbody>
    </table>
  );
};
