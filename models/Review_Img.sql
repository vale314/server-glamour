/*Creacion 14*/
CREATE TABLE REVIEW_IMG (
	ReviewImgId int NOT NULL AUTO_INCREMENT,
    
    fkReview int,
    
    pathDir varchar(255),
    nameFile varchar(255),
    
    FOREIGN KEY (fkReview) REFERENCES REVIEW(ReviewId),
    
    primary key(ReviewImgId)
);