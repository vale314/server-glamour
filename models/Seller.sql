/*Creacion 05*/

CREATE TABLE SELLERCLIENT (
    firstName varchar(255),
    lastName varchar(255),
    email varchar(255),
    pass varchar(255),
    primary key(email)
);

-- ALTER TABLE SELLERCLIENT
--   DROP COLUMN username;