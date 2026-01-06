import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import { Layout } from "./components";
import { Home, Song } from "./pages";
import GlobalStyles from "./Theme/globalStyles";

export default function App() {
  return (
    <>
      <GlobalStyles />
      <BrowserRouter>
          <Routes>
            <Route element={<Layout children={<Outlet />} />}>
              <Route index element={<Home />} />
              <Route path="/album/:id" element={<Song />} />
            </Route>
          </Routes>
      </BrowserRouter>
    </>
  )
}