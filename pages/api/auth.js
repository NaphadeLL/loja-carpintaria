import { gerarToken } from "@/lib/jwt";

export default function handler(req, res) {
  if (req.method === "POST") {
    const { email, senha } = req.body;
    if (email === "cliente@teste.com" && senha === "123456") {
      const token = gerarToken({ nome: "João da Silva", email });
      res.status(200).json({ nome: "João da Silva", token });
    } else {
      res.status(401).json({ erro: "Credenciais inválidas" });
    }
  } else {
    res.status(405).end();
  }
}
