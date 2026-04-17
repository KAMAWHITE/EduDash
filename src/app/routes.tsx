import { createBrowserRouter } from "react-router";
import { HomeOverview } from "./components/HomeOverview";
import { Layout } from "./components/Layout";
import { TestsOverview } from "./components/tests/TestsOverview";
import { UnitTestPage } from "./components/tests/UnitTestPage";
import { UnitPage } from "./components/units/UnitPage";
import { UnitsOverview } from "./components/units/UnitsOverview";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomeOverview },
      { path: "units", Component: UnitsOverview },
      { path: "units/:unitId", Component: UnitPage },
      { path: "tests", Component: TestsOverview },
      { path: "tests/:unitId", Component: UnitTestPage },
    ],
  },
]);
