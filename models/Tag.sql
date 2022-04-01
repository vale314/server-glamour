/*Creacion 10*/

CREATE TABLE TAG (
	TagId int NOT NULL AUTO_INCREMENT,    
    nameTag varchar(255) UNIQUE,
    
    primary key(TagId)
);