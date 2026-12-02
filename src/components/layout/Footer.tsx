import { EMAIL } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__row">
        <span>Nitin Khatri, graphic and motion designer, India</span>
        <span>Alone FX, freelance studio</span>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <span>2026</span>
      </div>
    </footer>
  );
}
