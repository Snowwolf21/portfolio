import Container from "../Container";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">

      <Container>

        <nav aria-label="Main" className="mt-4 rounded-2xl border border-border bg-nav-bg px-5 py-2.5 backdrop-blur-md">

          <DesktopNav />

          <MobileNav />

        </nav>

      </Container>

    </header>
  );
}