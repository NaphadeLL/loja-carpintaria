import { verificarToken } from "@/lib/jwt";

let pedidos = [];

export default function handler(req, res) {
  const token = req.headers.authorization?.split(" ")[1];
  const user = verificarToken(token);

  if (!user) return res.status(401).json({ erro: "Token inválido" });

  if (req.method === "GET") {
    const meusPedidos = pedidos.filter(p => p.email === user.email);
    res.status(200).json(meusPedidos);
  } else if (req.method === "POST") {
    const novoPedido = { ...req.body, email: user.email, data: new Date() };
    pedidos.push(novoPedido);
    res.status(201).json(novoPedido);
  } else {
    res.status(405).end();
  }
}
