CREATE TABLE REVIEW (
	ReviewId int NOT NULL AUTO_INCREMENT,    
    
	username varchar(255),
    numStars int,
    dateReview date,
    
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