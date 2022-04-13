/*Creacion 08*/

CREATE TABLE MODEL (
	ModelId int NOT NULL AUTO_INCREMENT,
    
    firstName varchar(255),
    username varchar(255) UNIQUE,
    lastName varchar(255),
    
    email varchar(255),
    
    pathDir varchar(255),
    nameFile varchar(255),
    
    height int,
    waist int,
    bust int,
    hips int,
    
    fkSize int,
    FOREIGN KEY (fkSize) REFERENCES SIZE(SizeId),
    activeItem boolean default(1),
    
    primary key(ModelId)
);

-- ALTER TABLE MODEL
--   ADD UNIQUE (username);
  