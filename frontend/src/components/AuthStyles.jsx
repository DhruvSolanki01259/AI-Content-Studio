const AuthStyles = () => (
  <style>{`
    .form {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .input-group {
      text-align: left;
    }

    .input-group label {
      font-size: 13px;
      color: var(--text-secondary);
    }

    input {
      width: 100%;
      margin-top: 6px;
      padding: 12px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--text-primary);
      outline: none;
      transition: 0.2s;
    }

    input:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 2px rgba(251, 146, 60, 0.2);
    }

    .btn {
      margin-top: 10px;
      padding: 12px;
      border-radius: 12px;
      border: none;
      background: var(--primary);
      color: white;
      font-weight: 600;
      cursor: pointer;
      transition: 0.2s;
    }

    .btn:hover {
      opacity: 0.9;
    }
  `}</style>
);

export default AuthStyles;
