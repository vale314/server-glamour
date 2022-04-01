/*Creacion 16*/
CREATE TABLE PURCHASE (
	PurchaseId int NOT NULL AUTO_INCREMENT,
    datePurchase DATETIME DEFAULT NOW(),
    IsFinish bool default(0),
    
    fkProduct int,
    FOREIGN KEY (fkProduct) REFERENCES PRODUCT(ProductId),
    
    fkUser varchar(255),
    FOREIGN KEY (fkUser) REFERENCES USERCLIENT(email),
    
    fkSize int,
    FOREIGN KEY (fkSize) REFERENCES SIZE(SizeId),
    
    fkSeller varchar(255),
    FOREIGN KEY (fkSeller) REFERENCES SELLERCLIENT(email),
    
    price float,
    quantity int,
    
    primary key(PurchaseId)
);