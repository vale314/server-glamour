/*Creacion 11*/
CREATE TABLE PRODUCT_TAG (
	Product_TagId int NOT NULL AUTO_INCREMENT,
    
    fkProduct int,
    
    activeItem boolean default(1),
    -- FOREIGN KEY (fkProduct) REFERENCES PRODUCT(ProductId),
    
    fkTag int,
    FOREIGN KEY (fkTag) REFERENCES TAG(TagId),
    
    primary key(Product_TagId)
);

-- COMANDO 19
ALTER TABLE PRODUCT_TAG
  ADD FOREIGN KEY (fkProduct)  REFERENCES PRODUCT(ProductId);
  
--   COMANDO 19.0
ALTER TABLE PRODUCT_TAG
  ADD CONSTRAINT fkProductTag UNIQUE(fkProduct, fkTag);