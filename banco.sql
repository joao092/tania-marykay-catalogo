-- Website institucional e catálogo de produtos - Tania Cotta
-- Script PostgreSQL (modelo físico). Pode ser executado mais de uma vez.

CREATE TABLE IF NOT EXISTS categorias (
    id_categoria  INTEGER GENERATED ALWAYS AS IDENTITY,
    nome          VARCHAR(80)  NOT NULL,
    descricao     TEXT,
    ativa         BOOLEAN      NOT NULL DEFAULT TRUE,
    CONSTRAINT pk_categorias      PRIMARY KEY (id_categoria),
    CONSTRAINT uq_categorias_nome UNIQUE (nome)
);

CREATE TABLE IF NOT EXISTS produtos (
    id_produto    INTEGER GENERATED ALWAYS AS IDENTITY,
    id_categoria  INTEGER      NOT NULL,
    nome          VARCHAR(150) NOT NULL,
    descricao     TEXT,
    imagem_url    VARCHAR(500),
    ativo         BOOLEAN      NOT NULL DEFAULT TRUE,
    CONSTRAINT pk_produtos PRIMARY KEY (id_produto),
    CONSTRAINT fk_produtos_categoria FOREIGN KEY (id_categoria)
        REFERENCES categorias (id_categoria)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS mensagens_contato (
    id_mensagem   INTEGER GENERATED ALWAYS AS IDENTITY,
    nome          VARCHAR(120) NOT NULL,
    email         VARCHAR(254) NOT NULL,
    assunto       VARCHAR(150) NOT NULL,
    mensagem      TEXT         NOT NULL,
    lida          BOOLEAN      NOT NULL DEFAULT FALSE,
    criada_em     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_mensagens_contato PRIMARY KEY (id_mensagem)
);

CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario    INTEGER GENERATED ALWAYS AS IDENTITY,
    nome          VARCHAR(120) NOT NULL,
    email         VARCHAR(254) NOT NULL,
    senha_hash    VARCHAR(255) NOT NULL,
    criado_em     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_usuarios       PRIMARY KEY (id_usuario),
    CONSTRAINT uq_usuarios_email UNIQUE (email)
);

-- Índices de apoio às consultas mais frequentes
CREATE INDEX IF NOT EXISTS idx_produtos_categoria_ativo
    ON produtos (id_categoria, ativo);

CREATE INDEX IF NOT EXISTS idx_mensagens_lida_criada
    ON mensagens_contato (lida, criada_em DESC);

-- Carga inicial das quatro categorias definidas na entrevista
INSERT INTO categorias (nome) VALUES
    ('Cuidados com a pele'),
    ('Cuidados corporais'),
    ('Fragrâncias'),
    ('Maquiagem')
ON CONFLICT (nome) DO NOTHING;

-- Produtos ilustrativos selecionados a partir das imagens do documento Word.
-- INSERT ... WHERE NOT EXISTS mantém o script idempotente (não duplica em rebuilds).
INSERT INTO produtos (id_categoria, nome, descricao, imagem_url, ativo)
SELECT 1, 'Demaquilante para a área dos olhos Mary Kay',
       'Demaquilante oil-free para a área dos olhos.',
       '/imagens/demaquilante.png', TRUE
WHERE NOT EXISTS (SELECT 1 FROM produtos WHERE nome = 'Demaquilante para a área dos olhos Mary Kay');

INSERT INTO produtos (id_categoria, nome, descricao, imagem_url, ativo)
SELECT 4, 'Pó compacto facial Mary Kay',
       'Pó compacto facial com três tons.',
       '/imagens/po-compacto.png', TRUE
WHERE NOT EXISTS (SELECT 1 FROM produtos WHERE nome = 'Pó compacto facial Mary Kay');

INSERT INTO produtos (id_categoria, nome, descricao, imagem_url, ativo)
SELECT 4, 'Corretivo para a região dos olhos Mary Kay',
       'Corretivo iluminador para a região dos olhos.',
       '/imagens/corretivo.png', TRUE
WHERE NOT EXISTS (SELECT 1 FROM produtos WHERE nome = 'Corretivo para a região dos olhos Mary Kay');

INSERT INTO produtos (id_categoria, nome, descricao, imagem_url, ativo)
SELECT 4, 'Blush líquido AT PLAY',
       'Blush líquido AT PLAY para as maçãs do rosto.',
       '/imagens/blush-at-play.jpeg', TRUE
WHERE NOT EXISTS (SELECT 1 FROM produtos WHERE nome = 'Blush líquido AT PLAY');

INSERT INTO produtos (id_categoria, nome, descricao, imagem_url, ativo)
SELECT 1, 'Clearproof',
       'Linha Clearproof de cuidados e limpeza da pele.',
       '/imagens/clearproof.jpeg', TRUE
WHERE NOT EXISTS (SELECT 1 FROM produtos WHERE nome = 'Clearproof');

INSERT INTO produtos (id_categoria, nome, descricao, imagem_url, ativo)
SELECT 2, 'Gel de banho Lavender & Coconut',
       'Gel de banho hidratante Lavender & Coconut.',
       '/imagens/corpo.jpeg', TRUE
WHERE NOT EXISTS (SELECT 1 FROM produtos WHERE nome = 'Gel de banho Lavender & Coconut');

INSERT INTO produtos (id_categoria, nome, descricao, imagem_url, ativo)
SELECT 3, 'AT PLAY pink',
       'Fragrância feminina AT PLAY pink.',
       '/imagens/fragrancias.jpeg', TRUE
WHERE NOT EXISTS (SELECT 1 FROM produtos WHERE nome = 'AT PLAY pink');
