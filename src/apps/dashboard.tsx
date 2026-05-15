import { mount } from "../core/mount";
import { AppShell } from "../core/AppShell";
import DashboardPro from "../components/DashboardPro";

mount(() => (
  <AppShell view="dashboard">
    {() => <DashboardPro />}
  </AppShell>
));
