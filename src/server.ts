import Fastify from "fastify";

type Cliente = {
  id: number;
  nome: string;
  cpf: string;
  data_de_nascimento: string;
};

const app = Fastify({ logger: true });
const clientes: Cliente[] = [];
let proximoId = 1;

app.get("/health", async () => ({
  status: "ok",
  service: "cadastro-clientes-api"
}));

app.get("/clientes", async () => clientes);

app.post<{ Body: Omit<Cliente, "id"> }>("/clientes", async (request, reply) => {
  const { nome, cpf, data_de_nascimento } = request.body;

  if (!nome?.trim() || !/^\d{11}$/.test(cpf) || !/^\d{4}-\d{2}-\d{2}$/.test(data_de_nascimento)) {
    return reply.code(400).send({
      erro: "Informe nome, CPF com 11 dígitos e data no formato AAAA-MM-DD."
    });
  }

  if (clientes.some((cliente) => cliente.cpf === cpf)) {
    return reply.code(409).send({ erro: "CPF já cadastrado." });
  }

  const novoCliente: Cliente = {
    id: proximoId++,
    nome: nome.trim(),
    cpf,
    data_de_nascimento
  };

  clientes.push(novoCliente);
  return reply.code(201).send(novoCliente);
});

const iniciar = async (): Promise<void> => {
  const porta = Number(process.env.PORT ?? 3000);
  await app.listen({ port: porta, host: "0.0.0.0" });
};

iniciar().catch((erro: unknown) => {
  app.log.error(erro);
  process.exit(1);
});
