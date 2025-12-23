-- Los nombres de las columnas deben coincidir exactamente con tu Entity de Java

INSERT INTO characters (name, age, occupation, birthdate, description, phrases, imageURL) 
SELECT 'Homer Simpson', 39, 'Safety Inspector', '1956-05-12', 'The lovable patriarch.', 'Doh!', 'https://bit.ly/homer-s'
WHERE NOT EXISTS (SELECT 1 FROM characters WHERE name = 'Homer Simpson');

INSERT INTO characters (name, age, occupation, birthdate, description, phrases, imageURL) 
SELECT 'Marge Simpson', 36, 'Homemaker', '1956-10-01', 'The moral compass.', 'Hmmmm...', 'https://bit.ly/marge-s'
WHERE NOT EXISTS (SELECT 1 FROM characters WHERE name = 'Marge Simpson');

INSERT INTO characters (name, age, occupation, birthdate, description, phrases, imageURL) 
SELECT 'Bart Simpson', 10, 'Student', '1979-02-23', 'The mischievous child.', 'Ay caramba!', 'https://bit.ly/bart-s'
WHERE NOT EXISTS (SELECT 1 FROM characters WHERE name = 'Bart Simpson');

INSERT INTO characters (name, age, occupation, birthdate, description, phrases, imageURL) 
SELECT 'Lisa Simpson', 8, 'Student', '1981-05-09', 'The intelligent child.', 'If anyone wants me, Ill be in my room.', 'https://bit.ly/lisa-s'
WHERE NOT EXISTS (SELECT 1 FROM characters WHERE name = 'Lisa Simpson');

INSERT INTO characters (name, age, occupation, birthdate, description, phrases, imageURL) 
SELECT 'Maggie Simpson', 1, 'Baby', '1988-01-01', 'The resourceful infant.', '(Sucking sounds)', 'https://bit.ly/maggie-s'
WHERE NOT EXISTS (SELECT 1 FROM characters WHERE name = 'Maggie Simpson');

