/*Creacion 10*/

CREATE TABLE TAG (
	TagId int NOT NULL AUTO_INCREMENT,    
    nameTag varchar(255) UNIQUE,
    activeItem boolean default(1),
    
    primary key(TagId)
);