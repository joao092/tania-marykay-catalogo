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
