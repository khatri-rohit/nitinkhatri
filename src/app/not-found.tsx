import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Masthead } from "@/components/layout/Masthead";

// Uses the `.notfound` styles that shipped in the artifact's stylesheet.
export default function NotFound() {
  return (
    <div className="site">
      <Masthead page="gallery" />
      <main className="notfound">
        <span className="kicker">404</span>
        <h1>This sheet never came off the press.</h1>
        <p>The page you’re looking for doesn’t exist. Head back to the front sheet.</p>
        <Link className="talk" href="/">
          Back to the front sheet
        </Link>
      </main>
      <Footer />
    </div>
  );
}
