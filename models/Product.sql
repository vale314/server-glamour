/*Creacion 15*/
CREATE TABLE PRODUCT (
	ProductId int NOT NULL AUTO_INCREMENT,
    dateCreation DATETIME DEFAULT NOW(),
    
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
    
    /* NumComments Count(Reviews) */
    
    fkModel int NOT NULL,
    FOREIGN KEY (fkModel) REFERENCES MODEL(ModelId),
    
    fkStore int NOT NULL,
    FOREIGN KEY (fkStore) REFERENCES STORE(StoreId),
    
    /* NumReviews Count(Reviews) */
    
	-- fkProductSize int,
--     FOREIGN KEY (fkProductSize) REFERENCES PRODUCT_SIZE(Product_SizeId),
    
    -- fkProduct_Tag int,
--     FOREIGN KEY (fkProduct_Tag) REFERENCES PRODUCT_TAG(Product_TagId),
    
    -- fkProduct_Img_Array int,
--     FOREIGN KEY (fkProduct_Img_Array) REFERENCES PRODUCT_IMG_ARRAY(Product_Img_ArrayId),
    
    -- fkProduct_Review int,
--     FOREIGN KEY (fkProduct_Review) REFERENCES PRODUCT_REVIEW(Product_ReviewId),
    
    fkCategorie int NOT NULL,
    FOREIGN KEY (fkCategorie) REFERENCES CATEGORIE(CategorieId),
    
    fkSeller varchar(255) NOT NULL,
    FOREIGN KEY (fkSeller) REFERENCES SELLERCLIENT(email),

    primary key(ProductId)
);

-- AFTER CREATE BRAND
-- SET FOREIGN_KEY_CHECKS=0;
-- ALTER TABLE PRODUCT
--  ADD FOREIGN KEY (brand) REFERENCES BRAND(title);


-- ALTER TABLE PRODUCT
-- ADD material varchar(50) NOT NULL DEFAULT ("algodon");

-- ALTER TABLE PRODUCT
-- ADD dateCreation DATETIME NOT NULL DEFAULT NOW();

-- ALTER TABLE PRODUCT MODIFY fkSeller varchar(255) NOT NULL;

-- ALTER TABLE PRODUCT
--  ADD FOREIGN KEY (fkStore) REFERENCES STORE(Storeid);

-- ALTER TABLE PRODUCT
-- 	DROP CONSTRAINT product_ibfk_2;
    
-- ALTER TABLE PRODUCT
-- 	DROP COLUMN fkProductSize;
 