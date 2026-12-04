/*
  DADOS DOS TUTORIAIS
  -------------------
  Para adicionar uma nova atualização, copie um bloco { ... } abaixo,
  cole no fim da lista (com vírgula) e altere os textos e imagens.

  - id:     identificador único (usado na URL: tutorial.html?id=...)
  - modulo: nome do módulo que aparece na tabela
  - tipo:   ex.: "Nova funcionalidade", "Melhoria", "Correção"
  - titulo: descrição curta da atualização
  - passos: lista de passos. Cada passo tem:
        titulo:  título do passo
        texto:   texto principal (aceita HTML, ex.: <strong>negrito</strong>)
        imagens: lista de caminhos de imagem (opcional)
        obs:     observação extra (opcional) e obsImagem (opcional)
*/
const TUTORIAIS = [
  {
    id: "gerenciar-acessos",
    modulo: "Equipe",
    tipo: "Nova funcionalidade",
    titulo: "Criação de perfis de usuários",
    passos: [
      {
        titulo: "1° Passo",
        texto: "Entre no módulo de <strong>Equipe</strong>, onde você consegue criar Perfis e visualizar o Histórico de Ações de sua equipe.",
        imagens: ["img/gerenciar-acessos/passo-1.png"]
      },
      {
        titulo: "2° Passo",
        texto: "Clique no botão de <strong>Adicionar colaborador</strong> e preencha o formulário com os dados do perfil a ser criado.",
        imagens: ["img/gerenciar-acessos/passo-2.png"],
        obs: "<strong>Observação:</strong> Para o primeiro perfil da empresa precisa ser um administrador. Nos próximos perfis você poderá escolher o nível de acesso."
      },
      {
        titulo: "3° Passo",
        texto: "Selecionar as configurações de acesso do perfil e depois clicar em <strong>Salvar novo colaborador</strong>.",
        imagens: ["img/gerenciar-acessos/passo-3.png"]
      },
      {
        titulo: "Editar, excluir e alternar entre perfis",
        texto: "Para editar as permissões ou dados de um perfil, entre no módulo de <strong>Equipes</strong> através de um perfil com acesso de Administrador. Clique nos (⋮) para poder <strong>Editar perfil, Permissões, Mudar a Senha ou Remover perfil.</strong>",
        imagens: ["img/gerenciar-acessos/passo-4.png"]
      },
      {
        titulo: "Trocar de perfil",
        texto: "Para trocar de perfil, no canto superior direito clique no ícone de perfil e selecione o botão de trocar perfil. Note que é possível <strong>editar perfil, trocar de conta</strong> caso possua acesso de outras empresas e <strong>sair da conta</strong> que estiver.",
        imagens: ["img/gerenciar-acessos/passo-5.png"]
      },
      {
        titulo: "Entrar no perfil",
        texto: "Selecione o perfil que deseja alterar, podendo filtrar por nome do colaborador e pelo cargo, digite a senha e entre no perfil.",
        imagens: ["img/gerenciar-acessos/passo-6.png"]
      }
    ]
  }
];
