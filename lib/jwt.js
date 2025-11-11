import jwt from "jsonwebtoken";

const SECRET = "segredo_supersecreto";

export function gerarToken(dados) {
  return jwt.sign(dados, SECRET, { expiresIn: "2h" });
}

export function verificarToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch (e) {
    return null;
  }
}
