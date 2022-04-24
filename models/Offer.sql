/*Creacion 19*/

CREATE TABLE OFFER (
	OfferId int NOT NULL AUTO_INCREMENT,
    price int not null,
    
    fkProduct int NOT NULL,
    FOREIGN KEY (fkProduct) REFERENCES PRODUCT(ProductId),
   
    activeItem boolean default(1),
    primary key(OfferId)
);