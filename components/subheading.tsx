interface SubheadingProps {
  text: string;
}

const Subheading = ({ text }: SubheadingProps) => (
  <h3 className="mb-1 inline-block text-2xl font-bold tracking-wider">
    {text}
  </h3>
);
export default Subheading;
