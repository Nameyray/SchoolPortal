interface Props {
  children?: React.ReactNode;
}

const StickyBottomComponent: React.FC<Props> = ({ children }) => {
  return <div className="sticky-bottom-bar shadow-sm">{children}</div>;
};

export default StickyBottomComponent;
