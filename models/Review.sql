/*Creacion 13*/
CREATE TABLE REVIEW (
	ReviewId int NOT NULL AUTO_INCREMENT,    

    /*
     username varchar(255),
     find username with fk
    */
    
    fkProduct_Review int,
    -- FOREIGN KEY (fkProduct_Review) REFERENCES PRODUCT_REVIEW(Product_ReviewId),
    
    numStars int,
    dateReview DATETIME DEFAULT NOW(),
    
    /*Find in MODEL PURCHASE*/
    color varchar(255),
	size varchar(255),
    
    reviewText varchar(500),
    
    trueSize bool,
    waist int,
    bust int,
    hips int,
    weight int,
    height int,
    uofl varchar(255),
    uofm varchar(255),
    
    helpful int default(0),
    
    primary key(ReviewId)
);

-- COMANDO 21

ALTER TABLE REVIEW
  ADD FOREIGN KEY (fkProduct_Review) REFERENCES PRODUCT_REVIEW(Product_ReviewId);