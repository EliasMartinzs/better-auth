import * as React from "react";

interface ResetPasswordProps {
  user: { email: string; name: string };
  url: string;
}

export const ResetPassword = ({ user, url }: ResetPasswordProps) => (
  <html lang="pt-BR">
    <body
      style={{
        fontFamily: "Arial, Helvetica, sans-serif",
        background: "#f7f7f7",
        margin: 0,
        padding: 0,
      }}
    >
      <div
        style={{
          maxWidth: "560px",
          margin: "32px auto",
          background: "#ffffff",
          borderRadius: "8px",
          padding: "24px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ color: "#111", marginBottom: "12px" }}>
          Redefinição de senha
        </h2>

        <p style={{ color: "#333", fontSize: "14px" }}>
          Olá, <strong>{user.name}</strong> 👋
        </p>

        <p style={{ color: "#333", fontSize: "14px" }}>
          Recebemos uma solicitação para redefinir sua senha. Clique no botão
          abaixo para continuar:
        </p>

        <div style={{ textAlign: "center", margin: "24px 0" }}>
          <a
            href={url}
            style={{
              background: "#7c3aed",
              color: "#fff",
              textDecoration: "none",
              padding: "12px 20px",
              borderRadius: "6px",
              display: "inline-block",
              fontWeight: "bold",
            }}
          >
            Redefinir senha
          </a>
        </div>

        <p style={{ fontSize: "12px", color: "#666" }}>
          Se você não solicitou essa ação, ignore este e-mail.
          <br />
          Caso o botão não funcione, copie e cole este link no navegador:
          <br />
          <a href={url} style={{ color: "#7c3aed", wordBreak: "break-all" }}>
            {url}
          </a>
        </p>
      </div>
    </body>
  </html>
);
