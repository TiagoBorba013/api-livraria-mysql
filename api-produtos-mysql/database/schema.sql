create database if not exists Livraria;
use Livraria;

drop table if exists Autor;


create table Autor(
    id_autor int primary key,
    nome varchar(50)
);


create table Livro(
    id_livro int primary key,
    titulo varchar(50),
    lido bool,
    ano int,
    autor_id int,
    constraint fk_livro_autor foreign key (autor_id) references Autor(id_autor)
);

INSERT INTO Autor (id_autor, nome) VALUES (1, 'Machado de Assis');