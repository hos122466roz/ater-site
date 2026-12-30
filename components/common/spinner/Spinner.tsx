import { DotPulse } from "ldrs/react";
import "ldrs/react/DotPulse.css";
interface SpinnerProps {
  color?: string;
  size?: number;
}
// Default values shown
const Spinner = ({ color, size=43 }: SpinnerProps) => {
 return <DotPulse size={size} speed="1.3" color="var(--primary)" />;
};
export default Spinner