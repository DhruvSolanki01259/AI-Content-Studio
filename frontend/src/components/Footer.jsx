const Footer = () => {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "20px 24px",
        textAlign: "center",
        background: "var(--card)",
        color: "var(--text-secondary)",
        fontSize: "14px",
      }}
    >
      <div style={{ marginBottom: "6px", fontWeight: "500" }}>
        AI Content Studio
      </div>

      <div>© {new Date().getFullYear()} All rights reserved.</div>
    </footer>
  );
};

export default Footer;
