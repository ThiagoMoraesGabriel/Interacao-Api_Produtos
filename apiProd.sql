create table produtosInfo (
    idProd serial primary key,
	nomeProd varchar(100),
	preco decimal(10,2),
	catProd varchar(50),
	modelo varchar(50),
	fabricante varchar(50),
	estoque integer,
	locall varchar(50)
);
drop table produtosInfo
select * from produtosInfo

insert into produtosInfo(nomeProd, preco, catProd, modelo, fabricante, estoque, locall)
values
    ('Mouse', 199.99, 'Periféricos', 'Gamer Redragon RGB Predator', 'Redragon', 100, 'Setor Informática');