import React, { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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

export default function Loja() {
  const [cliente, setCliente] = useState(null);
  const [mostrarCadastro, setMostrarCadastro] = useState(false);

  const loginFake = () => {
    setCliente("João da Silva");
    setMostrarCadastro(false);
  };

  return (
    <div className="p-6 space-y-6">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Loja Carpintaria</h1>
        <div className="space-x-2">
          {!cliente && (
            <>
              <Button onClick={() => setMostrarCadastro(true)}>Cadastrar</Button>
              <Button onClick={loginFake}>Login</Button>
            </>
          )}
          {cliente && (
            <span>Bem-vindo, {cliente}</span>
          )}
        </div>
      </header>

      {mostrarCadastro && (
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4 border p-4 rounded-xl">
          <input placeholder="Nome" className="p-2 border rounded" />
          <input placeholder="Email" type="email" className="p-2 border rounded" />
          <input placeholder="CPF" className="p-2 border rounded" />
          <input placeholder="Endereço" className="p-2 border rounded" />
          <input placeholder="Senha" type="password" className="p-2 border rounded" />
          <Button className="col-span-full">Cadastrar</Button>
        </form>
      )}

      {Object.keys(produtos).map((categoria) => (
        <section key={categoria}>
          <h2 className="text-xl font-semibold capitalize mt-8 mb-4">{categoria}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {produtos[categoria].map((p, idx) => (
              <Card key={idx} className="hover:shadow-lg">
                <CardContent className="p-4 space-y-2">
                  <Image src={p.imagem} alt={p.nome} width={300} height={200} className="rounded" />
                  <div className="text-lg font-medium">{p.nome}</div>
                  <Button className="w-full">Ver mais</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}