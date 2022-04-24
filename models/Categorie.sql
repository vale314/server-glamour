/*Creacion 03*/

CREATE TABLE CATEGORIE (
	CategorieId int NOT NULL AUTO_INCREMENT,
    nameCategorie varchar(255),
    pageCategorie varchar(255),
    orderBanner int,
    pathDirImg varchar(255),
    nameFileImg varchar(255),
    pathDirIcon varchar(255),
    nameFileIcon varchar(255),
    activeItem boolean default(1),
    primary key(CategorieId)
);

ALTER TABLE CATEGORIE
  ADD CONSTRAINT namePageCategorie UNIQUE(nameCategorie, pageCategorie);
  
-- ALTER TABLE CATEGORIE
--   DROP CONSTRAINT nameCategorie ;

  
  