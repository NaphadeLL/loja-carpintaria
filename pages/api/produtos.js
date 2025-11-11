export default function handler(req, res) {
  const produtos = {
    madeiras: [
      { nome: "MDF Branco", imagem: "/produtos/mdf-branco.jpg" },
      { nome: "Compensado Naval", imagem: "/produtos/compensado.jpg" },
      { nome: "Pinus", imagem: "/produtos/pinus.jpg" },
      { nome: "Cedro Rosa", imagem: "/produtos/cedro.jpg" },
    ],
    parafusos: [
      { nome: "Parafuso Philips 3.5x35mm", imagem: "/produtos/parafuso1.jpg" },
      { nome: "Parafuso Autoatarraxante", imagem: "/produtos/parafuso2.jpg" },
    ],
    ferramentas: [
      { nome: "Serra Circular", imagem: "/produtos/serra.jpg" },
      { nome: "Furadeira Bosch", imagem: "/produtos/furadeira.jpg" },
    ],
  };
  res.status(200).json(produtos);
}
