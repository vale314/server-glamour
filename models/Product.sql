CREATE TABLE PRODUCT (
	ProductId int NOT NULL AUTO_INCREMENT,
    title varchar(255),
    
    /*Main Image*/
    pathDirImg varchar(255),
    nameFileImg varchar(255),
    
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
    
    fkReview int,
    FOREIGN KEY (fkReview) REFERENCES MODEL(ReviewId),

    primary key(ProductId)
);