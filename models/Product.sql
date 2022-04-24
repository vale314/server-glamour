/*Creacion 15*/
CREATE TABLE PRODUCT (
	ProductId int NOT NULL AUTO_INCREMENT,
    dateCreation DATETIME DEFAULT NOW(),
    pageCategorie varchar(255) not null,
    
    title varchar(255),
    
    /*Main Image*/
    pathDir varchar(255),
    nameFile varchar(255),
    
	price float,
    currency varchar(255),
    /*Size -> ProductSize (TABLE N*N)*/
    
    /*Tag -> Product_Tag (TABLE N*N)*/
    
    daysToDelivery int,
    
    /* Img_Array -> Product_Img_Array (TABLE N*N) */
    
    numStars int,
    
    style varchar(50) NOT NULL DEFAULT ("casual"),
    
    material varchar(50) NOT NULL DEFAULT ("algodon"),
    
    activeItem boolean default(1),
    
    brand varchar(255) not null,
    FOREIGN KEY (brand) REFERENCES BRAND(title),
    
    fkModel int NOT NULL,
    FOREIGN KEY (fkModel) REFERENCES MODEL(ModelId),
    
    fkStore int NOT NULL,
    FOREIGN KEY (fkStore) REFERENCES STORE(StoreId),
    
    fkCategorie int NOT NULL,
    FOREIGN KEY (fkCategorie) REFERENCES CATEGORIE(CategorieId),
    
    fkSeller varchar(255) NOT NULL,
    FOREIGN KEY (fkSeller) REFERENCES SELLERCLIENT(email),

    primary key(ProductId)
);

 