/*Creacion 17*/

CREATE TABLE ADMINCLIENT (
    firstName varchar(255),
    lastName varchar(255),
    email varchar(255),
    pass varchar(255),
    activeItem boolean default(1),
    primary key(email)
    
);

-- ALTER TABLE ADMINCLIENT
--   DROP COLUMN active;