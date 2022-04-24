/*Creacion 14.3*/

CREATE TABLE BRAND (
    title varchar(255),
	
    pathDir varchar(255),
    nameFile varchar(255),
   
    activeItem boolean default(1),
    primary key(title)
);