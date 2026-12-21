import type { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";
import { withUniwind } from "uniwind";

const ThemedPath = withUniwind(Path);

export function T3Wordmark(props: {
  readonly height: number;
  readonly color?: ColorValue;
  readonly colorClassName?: string;
}) {
  return (
    <Svg
      accessibilityLabel="Q3-Lab"
      height={props.height}
      width={props.height}
      viewBox="21 19 88 88"
    >
      <ThemedPath
        d="M62 23A39 39 0 1 1 62 101A39 39 0 1 1 62 23ZM62 40A22 22 0 1 0 62 84A22 22 0 1 0 62 40ZM58 65H80L108 103H86Z"
        color={props.color}
        colorClassName={props.colorClassName}
        fill="currentColor"
      />
    </Svg>
  );
}
