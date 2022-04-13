/*Creacion 12*/
CREATE TABLE PRODUCT_IMG_ARRAY (
	Product_Img_ArrayId int NOT NULL AUTO_INCREMENT,
    
    fkProduct int,
    -- FOREIGN KEY (fkProduct) REFERENCES PRODUCT(ProductId),
    activeItem boolean default(1),
    
    fkImg_Array int,
    FOREIGN KEY (fkImg_Array) REFERENCES IMG_ARRAY(Img_ArrayId),
    
    primary key(Product_Img_ArrayId)
);

-- COMANDO 20
ALTER TABLE PRODUCT_IMG_ARRAY
  ADD FOREIGN KEY (fkProduct) REFERENCES PRODUCT(ProductId);
  
  --   COMANDO 18.0
ALTER TABLE PRODUCT_IMG_ARRAY
  ADD CONSTRAINT fkProductImg_Array UNIQUE(fkProduct, fkImg_Array);