CREATE TABLE BANNER (
	AdId int NOT NULL AUTO_INCREMENT,
    title varchar(255),
	pathDir varchar(255),
    nameFile varchar(255),
    typeBanner varchar(255),
    queryText varchar(255),
    store boolean,
    primary key(AdId)
);
