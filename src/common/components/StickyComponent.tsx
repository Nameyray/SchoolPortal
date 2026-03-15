interface Props {
  children?: React.ReactNode;
}
const StickyComponent: React.FC<Props> = ({ children }) => {
  return <div className="sticky-sub-bar shadow-sm">{children}</div>;
};
export default StickyComponent;
