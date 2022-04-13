/*Creacion 01*/

CREATE TABLE AD (
	AdId int NOT NULL AUTO_INCREMENT,
    title varchar(255),
	pathDir varchar(255),
    queryText varchar(255),
    nameFile varchar(255),
    store boolean,
    activeItem boolean default(1),
    primary key(AdId)
);

ALTER TABLE AD
ADD nameFile varchar(255);