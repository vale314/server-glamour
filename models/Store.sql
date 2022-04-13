/*Creacion 14.1*/
CREATE TABLE STORE (
	StoreId int NOT NULL AUTO_INCREMENT,    
    
    title varchar(255),
    
    pathDir varchar(255),
    nameFile varchar(255),
    
    lowPrice int,
    highPrice int,
    
    currencySimbol varchar(5) default("$"),
    isDeluxe bool default(false),
    numberStar float default(4.8),
	typeStore varchar(10) default("list"),
    store bool default(1),
    
    queryStore varchar(300) unique,
    activeItem boolean default(1),
    
    fkSeller varchar(255),
    FOREIGN KEY (fkSeller) REFERENCES SELLERCLIENT(email),
    
    primary key(StoreId)
);

--   COMANDO 14.2 After create table STORE
ALTER TABLE STORE
  ADD CONSTRAINT fkSellerQuery UNIQUE(queryStore, fkSeller);

DROP TABLE STORE;

-- ALTER TABLE SIZE
--   DROP COLUMN orderBanner;

ALTER TABLE SIZE
  ADD COLUMN orderBanner int UNIQUE;