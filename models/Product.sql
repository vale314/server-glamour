/*Creacion 15*/
CREATE TABLE PRODUCT (
	ProductId int NOT NULL AUTO_INCREMENT,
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
    
    /* NumComments Count(Reviews) */
    
    fkModel int,
    FOREIGN KEY (fkModel) REFERENCES MODEL(ModelId),
    
    /* NumReviews Count(Reviews) */
    
	-- fkProductSize int,
--     FOREIGN KEY (fkProductSize) REFERENCES PRODUCT_SIZE(Product_SizeId),
    
    -- fkProduct_Tag int,
--     FOREIGN KEY (fkProduct_Tag) REFERENCES PRODUCT_TAG(Product_TagId),
    
    -- fkProduct_Img_Array int,
--     FOREIGN KEY (fkProduct_Img_Array) REFERENCES PRODUCT_IMG_ARRAY(Product_Img_ArrayId),
    
    -- fkProduct_Review int,
--     FOREIGN KEY (fkProduct_Review) REFERENCES PRODUCT_REVIEW(Product_ReviewId),
    
    fkCategorie int,
    FOREIGN KEY (fkCategorie) REFERENCES CATEGORIE(CategorieId),
    
    fkSeller varchar(255),
    FOREIGN KEY (fkSeller) REFERENCES SELLERCLIENT(email),

    primary key(ProductId)
);

-- ALTER TABLE PRODUCT
-- 	DROP CONSTRAINT product_ibfk_2;
    
-- ALTER TABLE PRODUCT
-- 	DROP COLUMN fkProductSize;
 