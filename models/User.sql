/*Creacion 04*/

CREATE TABLE USERCLIENT (
    firstName varchar(255),
    username varchar(255),
    lastName varchar(255),
    email varchar(255),
    pass varchar(255),
    activeItem boolean default(1),
    primary key(email)
);
