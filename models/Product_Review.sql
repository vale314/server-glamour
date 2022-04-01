/*Creacion 14*/
CREATE TABLE PRODUCT_REVIEW (
	Product_ReviewId int NOT NULL AUTO_INCREMENT,
    
    fkReview int,
    FOREIGN KEY (fkReview) REFERENCES REVIEW(ReviewId),
    
    fkUser varchar(255),
    FOREIGN KEY (fkUser) REFERENCES USERCLIENT(email),
    
    fkProduct int,
    -- FOREIGN KEY (fkProduct) REFERENCES PRODUCT(ProductId),
    
    primary key(Product_ReviewId)
);

-- COMANDO 17

ALTER TABLE PRODUCT_REVIEW
  ADD FOREIGN KEY (fkProduct) REFERENCES PRODUCT(ProductId);