import * as React from "react";

interface WelcomeEmailProps {
  user: { email: string; name: string };
}

export const WelcomeEmail = ({ user }: WelcomeEmailProps) => (
  <html lang="pt-BR">
    <body
      style={{
        fontFamily: "Arial, Helvetica, sans-serif",
        background: "#f7f7f7",
        margin: 0,
        padding: 20,
      }}
    >
      <div
        style={{
          maxWidth: 560,
          margin: "auto",
          background: "#fff",
          padding: 20,
          borderRadius: 8,
        }}
      >
        <h2 style={{ color: "#111", marginBottom: 12 }}>
          Bem-vindo(a) ao Meu App!
        </h2>

        <p style={{ color: "#333", fontSize: 14 }}>
          Olá <strong>{user.name}</strong>,
        </p>

        <p style={{ color: "#333", fontSize: 14 }}>
          Estamos muito felizes por você ter se juntado a nós! 🎉
        </p>

        <p style={{ color: "#333", fontSize: 14 }}>
          Agora você pode começar a explorar todas as funcionalidades do nosso
          app e aproveitar ao máximo.
        </p>

        <p style={{ fontSize: 12, color: "#666", marginTop: 24 }}>
          Se precisar de ajuda, não hesite em nos contatar.
        </p>

        <p style={{ fontSize: 12, color: "#666", marginTop: 24 }}>
          💜 Equipe Meu App
        </p>
      </div>
    </body>
  </html>
);
