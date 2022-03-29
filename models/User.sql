CREATE TABLE USERCLIENT (
    firstName varchar(255),
    username varchar(255),
    lastName varchar(255),
    email varchar(255),
    pass varchar(255),
    primary key(email)
);

ALTER TABLE USERCLIENT
ADD primary key(email);

ALTER TABLE USERCLIENT
  DROP COLUMN pageBanner;
  