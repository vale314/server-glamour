CREATE TABLE PRODUCT_TAG (
	Product_TagId int NOT NULL AUTO_INCREMENT,
    
    fkProduct int,
    FOREIGN KEY (fkProduct) REFERENCES PRODUCT(ProductId),
    
    fkTag int,
    FOREIGN KEY (fkTag) REFERENCES SIZE(TagId),
    
    primary key(Product_TagId)
);