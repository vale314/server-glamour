/*Creacion 13*/
CREATE TABLE REVIEW (
	  ReviewId int NOT NULL AUTO_INCREMENT,    

    numStars int,
    dateReview DATETIME DEFAULT NOW(),
    
    color varchar(255),
	  size varchar(255),
    
    reviewText varchar(500),
    
    fkProduct int,
    fkUser varchar(255),
    
    trueSize bool,
    waist int,
    bust int,
    hips int,
    weight int,
    height int,
    uofl varchar(255) DEFAULT("cm"),
    uofm varchar(255) DEFAULT("kg"),
    
    helpful int default(0),
    activeItem boolean default(1),
    
    -- FOREIGN KEY (fkProduct) REFERENCES PRODUCT(ProductId),
	-- FOREIGN KEY (fkUser) REFERENCES USERCLIENT(email),
    
    primary key(ReviewId)
);

-- AFTER CREATE TABLE 
ALTER TABLE REVIEW
  ADD CONSTRAINT USERPRODUCT UNIQUE(fkUser, fkProduct);
  

-- COMANDO 22
ALTER TABLE REVIEW
ADD FOREIGN KEY (fkProduct) REFERENCES PRODUCT(ProductId);

-- COMANDO 23
ALTER TABLE REVIEW
ADD FOREIGN KEY (fkUser) REFERENCES USERCLIENT(email);


-- COMANDO 21
-- ALTER TABLE REVIEW
--   ADD FOREIGN KEY (fkProduct_Review) REFERENCES PRODUCT_REVIEW(Product_ReviewId);