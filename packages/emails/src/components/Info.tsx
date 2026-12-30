import { markdownToSafeHTML } from "@calcom/lib/markdownToSafeHTML";

export const Info = (props: {
  label: string;
  description: React.ReactNode | undefined | null;
  extraInfo?: React.ReactNode;
  withSpacer?: boolean;
  lineThrough?: boolean;
  formatted?: boolean;
  isLabelHTML?: boolean;
}) => {
  if (!props.description || props.description === "") return null;

  const safeDescription = markdownToSafeHTML(props.description.toString()) || "";
  const safeLabel = markdownToSafeHTML(props.label.toString());

  return (
    <div data-keep="1" style={{ margin: "0 0 16px 0" }}>
      <div data-keep="1" style={{ fontWeight: 700, color: "#121CA4" }}>
        {/* The text is cleaned by markdownToSafeHTML */}
        {props.isLabelHTML ? <span dangerouslySetInnerHTML={{ __html: safeLabel }} /> : props.label}
      </div>
      <div
        data-keep="1"
        style={{
          whiteSpace: props.formatted ? undefined : "pre-wrap",
          textDecoration: props.lineThrough ? "line-through" : undefined,
        }}>
        {props.formatted ? (
          <span dangerouslySetInnerHTML={{ __html: safeDescription }} />
        ) : (
          props.description
        )}
      </div>
      {props.extraInfo}
    </div>
  );
};
