export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} ReactTemplate. All rights reserved.</span>
      <div className="footer-links">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Support</a>
      </div>
    </footer>
  );
}
