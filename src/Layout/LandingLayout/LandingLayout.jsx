import { AppShell, Group, Burger, Text, NavLink } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Outlet } from "react-router";
import { Header } from "./Header";

const LandingLayout = () => {
  const [opened, { toggle }] = useDisclosure();
  //const navigate = useNavigate();

  return (
    <AppShell
      withBorder={false}
      header={{ height: 60 }}
      navbar={{ width: 300, breakpoint: "sm", collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header>
        {/* <Group h="100%" px="md"> */}
        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
        <Header />
        {/* </Group> */}
      </AppShell.Header>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
      {/* <AppShell.Aside p="md">Aside</AppShell.Aside> */}
      <AppShell.Footer p="md">test</AppShell.Footer>
    </AppShell>
  );

};

export { LandingLayout };
