import "@mantine/core/styles.css";

import { AppRoutes } from "./Routes";
import { MantineProvider } from "@mantine/core";
import { theme } from "./theme";

const App = () => {
  return (
    <MantineProvider theme={theme}>
      <AppRoutes />
    </MantineProvider>
  );
};
export default App;
