/*Creacion 05*/

CREATE TABLE SELLERCLIENT (
    firstName varchar(255),
    lastName varchar(255),
    email varchar(255),
    pass varchar(255),
    phone varchar(15),
    activeItem boolean default(1),
    primary key(email)
);

-- ALTER TABLE SELLERCLIENT
--   DROP COLUMN username;