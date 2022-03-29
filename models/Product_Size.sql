CREATE TABLE PRODUCT_SIZE (
	Product_SizeId int NOT NULL AUTO_INCREMENT,    
    
	fkProduct int,
    FOREIGN KEY (fkProduct) REFERENCES PRODUCT(ProductId),
    
    fkSize int,
    FOREIGN KEY (fkSize) REFERENCES SIZE(SizeId),
    
    primary key(Product_SizeId)
);