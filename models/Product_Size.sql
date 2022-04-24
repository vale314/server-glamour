/*Creacion 09*/

CREATE TABLE PRODUCT_SIZE (
	Product_SizeId int NOT NULL AUTO_INCREMENT,    
    
	fkProduct int,
    -- FOREIGN KEY (fkProduct) REFERENCES PRODUCT(ProductId),
    
    fkSize int,
    FOREIGN KEY (fkSize) REFERENCES SIZE(SizeId),
    activeItem boolean default(1),
    
    primary key(Product_SizeId)
);

-- COMANDO 18
ALTER TABLE PRODUCT_SIZE
  ADD FOREIGN KEY (fkProduct)  REFERENCES PRODUCT(ProductId);

--   COMANDO 18.0
ALTER TABLE PRODUCT_SIZE
  ADD CONSTRAINT fkProductSize UNIQUE(fkProduct, fkSize);
  
-- COMMIT; (NO SE OCUPA)
-- SET FOREIGN_KEY_CHECKS=0;
-- alter table PRODUCT_SIZE modify column Product_SizeId int NOT NULL AUTO_INCREMENT;
-- SET FOREIGN_KEY_CHECKS=1;