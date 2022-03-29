CREATE TABLE MODEL (
	ModelId int NOT NULL AUTO_INCREMENT,
    
    pathDirImg varchar(255),
    nameFileImg varchar(255),
    
    height int,
    waist int,
    bust int,
    hips int,
    
    fkSize int,
    FOREIGN KEY (fkSize) REFERENCES SIZE(SizeId),
    
    primary key(ModelId)
);