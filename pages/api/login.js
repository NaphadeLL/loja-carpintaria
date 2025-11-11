export default function handler(req, res) {
  if (req.method === "POST") {
    const { email, senha } = req.body;
    if (email === "cliente@teste.com" && senha === "123456") {
      res.status(200).json({ nome: "João da Silva", token: "abc123" });
    } else {
      res.status(401).json({ erro: "Credenciais inválidas" });
    }
  } else {
    res.status(405).end(); // Método não permitido
  }
}
