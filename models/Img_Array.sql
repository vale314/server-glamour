/*Creacion 06*/

CREATE TABLE IMG_ARRAY (
	Img_ArrayId int NOT NULL AUTO_INCREMENT,    

    pathDir varchar(255),
    nameFile varchar(255),
    
    activeItem boolean default(1),
    
    primary key(Img_ArrayId)
);