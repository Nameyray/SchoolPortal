interface Props {
  smaller?: boolean;
  thinner?: boolean;
}
const SpinnerNew: React.FC<Props> = ({ smaller, thinner }) => {
  return (
    <span
      className="indicator-progress text-center"
      style={{ display: "block" }}
    >
      <span
        className={`spinner-border spinner-border-${
          smaller ? "sm" : "md"
        } align-middle ms-2 ${thinner ? "small" : ""}`}
      ></span>
    </span>
  );
};
export default SpinnerNew;
