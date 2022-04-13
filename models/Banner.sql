/*Creacion 02*/

CREATE TABLE BANNER (
	BannerId int NOT NULL AUTO_INCREMENT,
    title varchar(255),
	pathDir varchar(255),
    nameFile varchar(255),
    typeBanner varchar(255),
    queryText varchar(255),
    pageBanner varchar(255),
    componentBanner varchar(255),
    orderBanner int,
    store boolean,
    activeItem boolean default(1),
    primary key(AdId)
);

ALTER TABLE BANNER
ADD pageBanner varchar(255);

SET SQL_SAFE_UPDATES=0;
UPDATE BANNER SET pageBanner = ("Women");
SET SQL_SAFE_UPDATES=1;