// Dados fictícios das oportunidades da plataforma Inclui+
// Base demonstrativa: 20 vagas, sem integração com banco de dados.

const vagas = [
    {
        "id": 1,
        "cargo": "Assistente Administrativo",
        "empresa": "Grupo Horizonte",
        "logo": "assets/logos/empresa-horizonte.png",
        "area": "Administrativo",
        "descricao": "Apoiar as rotinas administrativas, contribuindo para a organização de documentos, informações e processos internos.",
        "responsabilidades": [
            "Organizar e atualizar documentos e planilhas",
            "Apoiar o atendimento interno e externo",
            "Auxiliar no controle de agendas e arquivos"
        ],
        "requisitos": [
            "Ensino médio completo",
            "Conhecimento básico em informática",
            "Boa comunicação e organização"
        ],
        "salario": "R$ 2.200,00",
        "beneficios": [
            "Vale-transporte",
            "Vale-refeição",
            "Plano de saúde"
        ],
        "modalidade": "Presencial",
        "tipoContrato": "CLT",
        "localizacao": "Barra Mansa, RJ",
        "dataPublicacao": "2026-12-01",
        "recursosAcessibilidade": [
            "Acesso físico",
            "Banheiro adaptado"
        ]
    },
    {
        "id": 2,
        "cargo": "Desenvolvedor(a) Front-end Júnior",
        "empresa": "Nuvem Digital",
        "logo": "assets/logos/nuvem-digital.png",
        "area": "Tecnologia",
        "descricao": "Atuar no desenvolvimento e na manutenção de interfaces web, trabalhando em conjunto com o time de produto e design.",
        "responsabilidades": [
            "Desenvolver interfaces com HTML, CSS e JavaScript",
            "Corrigir problemas de interface",
            "Participar de revisões de código"
        ],
        "requisitos": [
            "Conhecimentos em HTML, CSS e JavaScript",
            "Noções de Git",
            "Desejável conhecimento em React"
        ],
        "salario": "R$ 3.200,00",
        "beneficios": [
            "Vale-refeição",
            "Plano de saúde",
            "Auxílio para cursos"
        ],
        "modalidade": "Híbrida",
        "tipoContrato": "CLT",
        "localizacao": "Volta Redonda, RJ",
        "dataPublicacao": "2026-12-02",
        "recursosAcessibilidade": [
            "Horário flexível",
            "Adaptações individualizadas"
        ]
    },
    {
        "id": 3,
        "cargo": "Auxiliar de Logística",
        "empresa": "RotaSul Distribuição",
        "logo": "assets/logos/rotasul.png",
        "area": "Logística",
        "descricao": "Apoiar o controle de entrada e saída de mercadorias e a organização das atividades do setor logístico.",
        "responsabilidades": [
            "Conferir registros de recebimento",
            "Atualizar controles de estoque",
            "Apoiar a organização de materiais"
        ],
        "requisitos": [
            "Ensino médio completo",
            "Conhecimento básico em planilhas",
            "Atenção aos detalhes"
        ],
        "salario": "R$ 1.850,00",
        "beneficios": [
            "Vale-transporte",
            "Vale-alimentação"
        ],
        "modalidade": "Presencial",
        "tipoContrato": "CLT",
        "localizacao": "Resende, RJ",
        "dataPublicacao": "2026-12-03",
        "recursosAcessibilidade": [
            "Comunicação por texto"
        ]
    },
    {
        "id": 4,
        "cargo": "Estágio em Recursos Humanos",
        "empresa": "Conecta Pessoas",
        "logo": "assets/logos/conecta-pessoas.png",
        "area": "Recursos Humanos",
        "descricao": "Dar suporte às atividades de recrutamento, integração e organização de informações da área de Recursos Humanos.",
        "responsabilidades": [
            "Apoiar a divulgação de vagas",
            "Organizar documentos de candidatos",
            "Auxiliar no agendamento de entrevistas"
        ],
        "requisitos": [
            "Cursando Administração, Psicologia ou Gestão de RH",
            "Conhecimento básico em ferramentas digitais"
        ],
        "salario": "R$ 1.200,00",
        "beneficios": [
            "Bolsa-auxílio",
            "Vale-transporte",
            "Seguro de vida"
        ],
        "modalidade": "Presencial",
        "tipoContrato": "Estágio",
        "localizacao": "Barra Mansa, RJ",
        "dataPublicacao": "2026-12-04",
        "recursosAcessibilidade": [
            "Leitor de tela",
            "Materiais acessíveis"
        ]
    },
    {
        "id": 5,
        "cargo": "Atendente de Relacionamento",
        "empresa": "Ativa Serviços",
        "logo": "assets/logos/ativa-servicos.png",
        "area": "Atendimento",
        "descricao": "Realizar atendimento aos clientes por canais digitais, oferecendo orientações e registrando solicitações.",
        "responsabilidades": [
            "Responder dúvidas por chat e e-mail",
            "Registrar solicitações no sistema",
            "Encaminhar demandas às áreas responsáveis"
        ],
        "requisitos": [
            "Ensino médio completo",
            "Boa comunicação escrita",
            "Conhecimento básico em informática"
        ],
        "salario": "A combinar",
        "beneficios": [
            "Vale-refeição",
            "Plano odontológico"
        ],
        "modalidade": "Remota",
        "tipoContrato": "CLT",
        "localizacao": "Brasil (trabalho remoto)",
        "dataPublicacao": "2026-12-04",
        "recursosAcessibilidade": [
            "Comunicação por texto",
            "Horário flexível",
            "Adaptações individualizadas"
        ]
    },
    {
        "id": 6,
        "cargo": "Jovem Aprendiz - Auxiliar de Escritório",
        "empresa": "Metalúrgica Vale",
        "logo": "assets/logos/metalurgica-vale.png",
        "area": "Administrativo",
        "descricao": "Participar de atividades de aprendizagem e apoiar tarefas administrativas simples, com acompanhamento da equipe.",
        "responsabilidades": [
            "Digitalizar e organizar documentos",
            "Auxiliar no preenchimento de planilhas",
            "Apoiar a rotina de atendimento interno"
        ],
        "requisitos": [
            "Idade conforme regras do programa de aprendizagem",
            "Ensino médio cursando ou completo",
            "Disponibilidade para a jornada de aprendizagem"
        ],
        "salario": "R$ 950,00",
        "beneficios": [
            "Vale-transporte",
            "Vale-alimentação"
        ],
        "modalidade": "Presencial",
        "tipoContrato": "Jovem Aprendiz",
        "localizacao": "Volta Redonda, RJ",
        "dataPublicacao": "2026-12-05",
        "recursosAcessibilidade": [
            "Acesso físico"
        ]
    },
        {
        "id": 7,
        "cargo": "Analista Financeiro Júnior",
        "empresa": "Ponto Certo Consultoria",
        "logo": "assets/logos/ponto-certo.png",
        "area": "Financeiro",
        "descricao": "Apoiar processos financeiros, conferência de informações e elaboração de relatórios de acompanhamento.",
        "responsabilidades": [
            "Conferir lançamentos financeiros",
            "Auxiliar na conciliação de informações",
            "Preparar relatórios em planilhas"
        ],
        "requisitos": [
            "Ensino superior cursando ou completo em Administração, Contabilidade ou áreas afins",
            "Excel intermediário"
        ],
        "salario": "R$ 2.800,00",
        "beneficios": [
            "Vale-refeição",
            "Plano de saúde",
            "Participação nos resultados"
        ],
        "modalidade": "Presencial",
        "tipoContrato": "CLT",
        "localizacao": "Resende, RJ",
        "dataPublicacao": "2026-12-05",
        "recursosAcessibilidade": [
            "Banheiro adaptado",
            "Mobiliário acessível"
        ]
    },
    {
        "id": 8,
        "cargo": "Estágio em Design Gráfico",
        "empresa": "Estúdio Traço",
        "logo": "assets/logos/estudio-traco.png",
        "area": "Design",
        "descricao": "Apoiar a criação de peças visuais para mídias digitais e materiais institucionais.",
        "responsabilidades": [
            "Ajustar peças gráficas existentes",
            "Apoiar a criação de layouts",
            "Organizar arquivos e referências visuais"
        ],
        "requisitos": [
            "Cursando Design ou Comunicação",
            "Noções de ferramentas de edição gráfica",
            "Portfólio acadêmico ou pessoal desejável"
        ],
        "salario": "R$ 1.300,00",
        "beneficios": [
            "Bolsa-auxílio",
            "Vale-transporte"
        ],
        "modalidade": "Presencial",
        "tipoContrato": "Estágio",
        "localizacao": "Volta Redonda, RJ",
        "dataPublicacao": "2026-12-05",
        "recursosAcessibilidade": [
            "Materiais acessíveis",
            "Legendas em conteúdos audiovisuais"
        ]
    },
    {
        "id": 9,
        "cargo": "Auxiliar de Produção",
        "empresa": "Indústria Progresso",
        "logo": "assets/logos/industria-progresso.png",
        "area": "Produção",
        "descricao": "Apoiar as atividades de produção seguindo orientações operacionais e procedimentos de segurança.",
        "responsabilidades": [
            "Apoiar a organização do posto de trabalho",
            "Realizar registros simples de produção",
            "Seguir procedimentos de qualidade e segurança"
        ],
        "requisitos": [
            "Ensino médio completo ou cursando",
            "Atenção e disposição para aprender",
            "Disponibilidade para o horário informado pela empresa"
        ],
        "salario": "R$ 1.900,00",
        "beneficios": [
            "Vale-transporte",
            "Refeitório no local",
            "Assistência médica"
        ],
        "modalidade": "Presencial",
        "tipoContrato": "Temporário",
        "localizacao": "Barra Mansa, RJ",
        "dataPublicacao": "2026-12-05",
        "recursosAcessibilidade": [
            "Adaptações individualizadas"
        ]
    },
    {
        "id": 10,
        "cargo": "Assistente de Suporte de TI",
        "empresa": "Byte a Byte Tecnologia",
        "logo": "assets/logos/byteabyte.png",
        "area": "Tecnologia",
        "descricao": "Prestar suporte inicial aos usuários, registrando chamados e auxiliando na resolução de problemas técnicos.",
        "responsabilidades": [
            "Registrar e acompanhar chamados",
            "Orientar usuários em dúvidas básicas",
            "Apoiar a configuração de equipamentos"
        ],
        "requisitos": [
            "Ensino médio completo ou curso técnico em andamento",
            "Noções de sistemas operacionais e redes",
            "Boa comunicação"
        ],
        "salario": "R$ 2.400,00",
        "beneficios": [
            "Vale-refeição",
            "Plano de saúde",
            "Auxílio internet"
        ],
        "modalidade": "Híbrida",
        "tipoContrato": "CLT",
        "localizacao": "Resende, RJ",
        "dataPublicacao": "2026-12-05",
        "recursosAcessibilidade": [
            "Comunicação por texto",
            "Horário flexível"
        ]
    },
        {
        "id": 11,
        "cargo": "Estágio em Compras",
        "empresa": "Suprimentos Brasil",
        "logo": "assets/logos/suprimentos-brasil.png",
        "area": "Administrativo",
        "descricao": "Apoiar cotações, pedidos e acompanhamento de entregas junto a fornecedores.",
        "responsabilidades": [
            "Solicitar e comparar cotações",
            "Atualizar pedidos de compra",
            "Acompanhar prazos de entrega"
        ],
        "requisitos": [
            "Ensino médio completo",
            "Conhecimento básico em Excel",
            "Organização e comunicação"
        ],
        "salario": "R$ 1.250,00",
        "beneficios": [
            "Vale-transporte",
            "Vale-refeição",
            "Plano odontológico"
        ],
        "modalidade": "Híbrida",
        "tipoContrato": "Estágio",
        "localizacao": "Barra Mansa, RJ",
        "dataPublicacao": "2026-12-06",
        "recursosAcessibilidade": [
            "Acesso físico",
            "Mobiliário acessível"
        ]
    },
        {
        "id": 12,
        "cargo": "Desenvolvedor(a) Back-end Júnior",
        "empresa": "Código Aberto Sistemas",
        "logo": "assets/logos/codigo-aberto.png",
        "area": "Tecnologia",
        "descricao": "Apoiar o desenvolvimento de serviços e APIs, contribuindo para a manutenção das aplicações da empresa.",
        "responsabilidades": [
            "Implementar e testar endpoints",
            "Apoiar a integração com bancos de dados",
            "Documentar funcionalidades"
        ],
        "requisitos": [
            "Conhecimentos em lógica de programação",
            "Noções de Java, Python ou Node.js",
            "Conhecimento básico de Git"
        ],
        "salario": "R$ 3.500,00",
        "beneficios": [
            "Vale-refeição",
            "Plano de saúde",
            "Auxílio home office"
        ],
        "modalidade": "Híbrida",
        "tipoContrato": "CLT",
        "localizacao": "Volta Redonda, RJ",
        "dataPublicacao": "2026-12-06",
        "recursosAcessibilidade": [
            "Horário flexível",
            "Comunicação por texto",
            "Adaptações individualizadas"
        ]
    },
    {
        "id": 13,
        "cargo": "Auxiliar de Atendimento",
        "empresa": "Clínica Bem Viver",
        "logo": "assets/logos/clinica-bem-viver.png",
        "area": "Atendimento",
        "descricao": "Recepcionar solicitações e orientar usuários sobre serviços, horários e procedimentos da clínica.",
        "responsabilidades": [
            "Prestar informações por telefone e presencialmente",
            "Organizar registros de atendimento",
            "Direcionar solicitações aos setores"
        ],
        "requisitos": [
            "Ensino médio completo",
            "Boa comunicação",
            "Conhecimento básico em informática"
        ],
        "salario": "R$ 1.780,00",
        "beneficios": [
            "Vale-transporte",
            "Vale-alimentação"
        ],
        "modalidade": "Híbrida",
        "tipoContrato": "CLT",
        "localizacao": "Resende, RJ",
        "dataPublicacao": "2026-12-06",
        "recursosAcessibilidade": [
            "Comunicação por texto",
            "Acesso físico"
        ]
    },
    {
        "id": 14,
        "cargo": "Estágio em Análise de Dados",
        "empresa": "DataPonte",
        "logo": "assets/logos/dataponte.png",
        "area": "Tecnologia",
        "descricao": "Auxiliar na organização, análise e apresentação de dados para apoiar decisões das equipes.",
        "responsabilidades": [
            "Organizar bases de dados",
            "Atualizar painéis e planilhas",
            "Apoiar a elaboração de relatórios"
        ],
        "requisitos": [
            "Cursando Sistemas de Informação, Engenharia de Software, Estatística ou áreas afins",
            "Noções de Excel",
            "Interesse em análise de dados"
        ],
        "salario": "R$ 1.450,00",
        "beneficios": [
            "Bolsa-auxílio",
            "Vale-refeição",
            "Auxílio internet"
        ],
        "modalidade": "Remota",
        "tipoContrato": "Estágio",
        "localizacao": "Brasil (trabalho remoto)",
        "dataPublicacao": "2026-12-06",
        "recursosAcessibilidade": [
            "Leitor de tela",
            "Materiais acessíveis",
            "Horário flexível"
        ]
    },
    {
        "id": 15,
        "cargo": "Jovem Aprendiz - Apoio à Logística",
        "empresa": "Distribuidora Caminhos",
        "logo": "assets/logos/distribuidora-caminhos.png",
        "area": "Logística",
        "descricao": "Participar do programa de aprendizagem e apoiar rotinas administrativas e de controle logístico.",
        "responsabilidades": [
            "Organizar documentos de transporte",
            "Atualizar controles simples",
            "Apoiar a conferência de informações"
        ],
        "requisitos": [
            "Idade conforme regras do programa de aprendizagem",
            "Ensino médio cursando ou completo",
            "Interesse em aprender rotinas logísticas"
        ],
        "salario": "R$ 1.000,00",
        "beneficios": [
            "Vale-transporte",
            "Vale-alimentação",
            "Curso de aprendizagem"
        ],
        "modalidade": "Presencial",
        "tipoContrato": "Jovem Aprendiz",
        "localizacao": "Volta Redonda, RJ",
        "dataPublicacao": "2026-12-06",
        "recursosAcessibilidade": [
            "Banheiro adaptado"
        ]
    },
    {
        "id": 16,
        "cargo": "Analista de Comunicação Júnior",
        "empresa": "Ideia em Movimento",
        "logo": "assets/logos/ideia-movimento.png",
        "area": "Comunicação",
        "descricao": "Apoiar o planejamento e a produção de conteúdos para canais digitais e comunicação interna.",
        "responsabilidades": [
            "Produzir textos para canais digitais",
            "Apoiar o calendário editorial",
            "Acompanhar indicadores de conteúdo"
        ],
        "requisitos": [
            "Formação ou graduação em andamento em Comunicação, Jornalismo ou áreas relacionadas",
            "Boa escrita",
            "Noções de mídias sociais"
        ],
        "salario": "R$ 2.700,00",
        "beneficios": [
            "Vale-refeição",
            "Plano de saúde",
            "Auxílio educação"
        ],
        "modalidade": "Híbrida",
        "tipoContrato": "CLT",
        "localizacao": "Barra Mansa, RJ",
        "dataPublicacao": "2026-12-06",
        "recursosAcessibilidade": [
            "Legendas em conteúdos audiovisuais",
            "Comunicação por texto"
        ]
    },
        {
        "id": 17,
        "cargo": "Assistente de Recursos Humanos",
        "empresa": "Conecta Pessoas",
        "logo": "assets/logos/conecta-pessoas.png",
        "area": "Recursos Humanos",
        "descricao": "Apoiar os processos de recrutamento, seleção e desenvolvimento de pessoas.",
        "responsabilidades": [
            "Organizar documentos de candidatos",
            "Apoiar o agendamento de entrevistas",
            "Auxiliar nas atividades de integração"
        ],
        "requisitos": [
            "Ensino superior cursando em Administração, Psicologia ou Gestão de RH",
            "Conhecimento básico em informática",
            "Boa comunicação e organização"
        ],
        "salario": "R$ 2.300,00",
        "beneficios": [
            "Vale-transporte",
            "Vale-refeição",
            "Plano odontológico"
        ],
        "modalidade": "Presencial",
        "tipoContrato": "CLT",
        "localizacao": "Barra Mansa, RJ",
        "dataPublicacao": "2026-12-06",
        "recursosAcessibilidade": [
            "Acesso físico",
            "Intérprete de Libras sob agendamento"
        ]
    },
    {
        "id": 18,
        "cargo": "Assistente de Marketing Digital",
        "empresa": "Agência Criativa",
        "logo": "assets/logos/agencia-criativa.png",
        "area": "Marketing",
        "descricao": "Apoiar a execução de campanhas digitais e a produção de conteúdos para redes sociais.",
        "responsabilidades": [
            "Programar publicações nas redes sociais",
            "Acompanhar resultados de campanhas",
            "Auxiliar na criação de conteúdos"
        ],
        "requisitos": [
            "Ensino superior cursando ou completo em Marketing ou Comunicação",
            "Conhecimento básico em redes sociais",
            "Criatividade e boa comunicação"
        ],
        "salario": "A combinar",
        "beneficios": [
            "Vale-refeição",
            "Auxílio home office"
        ],
        "modalidade": "Remota",
        "tipoContrato": "CLT",
        "localizacao": "Brasil (trabalho remoto)",
        "dataPublicacao": "2026-12-06",
        "recursosAcessibilidade": [
            "Comunicação por texto",
            "Horário flexível",
            "Adaptações individualizadas"
        ]
    },
    {
        "id": 19,
        "cargo": "Auxiliar Administrativo",
        "empresa": "Grupo Horizonte",
        "logo": "assets/logos/empresa-horizonte.png",
        "area": "Administrativo",
        "descricao": "Apoiar as atividades administrativas da empresa, contribuindo para a organização de informações e documentos.",
        "responsabilidades": [
            "Arquivar documentos físicos e digitais",
            "Atualizar planilhas e cadastros",
            "Auxiliar no atendimento interno"
        ],
        "requisitos": [
            "Ensino médio completo",
            "Conhecimento básico em pacote Office",
            "Organização e responsabilidade"
        ],
        "salario": "R$ 1.950,00",
        "beneficios": [
            "Vale-transporte",
            "Vale-alimentação",
            "Plano de saúde"
        ],
        "modalidade": "Presencial",
        "tipoContrato": "Temporário",
        "localizacao": "Resende, RJ",
        "dataPublicacao": "2026-12-06",
        "recursosAcessibilidade": [
            "Mobiliário acessível",
            "Adaptações individualizadas"
        ]
    },
    {
        "id": 20,
        "cargo": "Jovem Aprendiz - Auxiliar Administrativo",
        "empresa": "Vale Conecta",
        "logo": "assets/logos/vale-conecta.png",
        "area": "Administrativo",
        "descricao": "Participar de um programa de aprendizagem com atividades práticas de apoio administrativo e acompanhamento profissional.",
        "responsabilidades": [
            "Organizar documentos e arquivos",
            "Auxiliar no preenchimento de planilhas",
            "Apoiar atividades administrativas do setor"
        ],
        "requisitos": [
            "Idade conforme regras do programa de aprendizagem",
            "Ensino médio cursando ou completo",
            "Conhecimento básico em informática desejável"
        ],
        "salario": "R$ 950,00",
        "beneficios": [
            "Vale-transporte",
            "Vale-alimentação",
            "Curso de aprendizagem"
        ],
        "modalidade": "Presencial",
        "tipoContrato": "Jovem Aprendiz",
        "localizacao": "Barra Mansa, RJ",
        "dataPublicacao": "2026-12-06",
        "recursosAcessibilidade": [
            "Acesso físico",
            "Banheiro adaptado",
            "Comunicação por texto"
        ]
    }
];