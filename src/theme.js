import { Button, createTheme } from "@mantine/core";
const defaultColor = [
  "#f6eeff",
  "#e7d9f7",
  "#cab1ea",
  "#ad86dd",
  "#9462d2",
  "#854bcb",
  "#7d3fc9",
  "#6b31b2",
  "#5f2ba0",
  "#52238d",
];

const color2 = [
  "#effde7",
  "#e1f8d4",
  "#c3efab",
  "#a2e67e",
  "#87de58",
  "#75d93f",
  "#6bd731",
  "#59be23",
  "#4da91b",
  "#3d920d",
];
export const theme = createTheme({
  /** Put your mantine theme override here */
  colors: {
    defaultColor,
    color2,
  },
  primaryColor: "defaultColor",
  components:{
    Button
  }
});
