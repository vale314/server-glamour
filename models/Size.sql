/*Creacion 07*/
CREATE TABLE SIZE (
	SizeId int NOT NULL AUTO_INCREMENT,    
    nameSize varchar(255) UNIQUE,
    orderBanner int UNIQUE,
    activeItem boolean default(1),
    
    primary key(SizeId)
);

-- ALTER TABLE SIZE
--   DROP COLUMN orderBanner;

-- ALTER TABLE SIZE
--   ADD COLUMN orderBanner int UNIQUE;