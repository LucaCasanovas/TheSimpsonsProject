package com.practice.TheSimpsons.dto;

import com.practice.TheSimpsons.entity.Character;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CharacterDTO {

    private Integer id;
    private String name;
    private Integer age;
    private String occupation;
    private LocalDate birthdate;
    private String description;
    private String phrases;
    private String imageURL;

    public static CharacterDTO fromEntity(Character character) {
        if (character == null) {
            return null;
        }
        return new CharacterDTO(
                character.getId(),
                character.getName(),
                character.getAge(),
                character.getOccupation(),
                character.getBirthdate(),
                character.getDescription(),
                character.getPhrases(),
                character.getImageURL()
        );
    }

    public Character toEntity() {
        Character character = new Character();
        character.setId(this.id);
        character.setName(this.name);
        character.setAge(this.age);
        character.setOccupation(this.occupation);
        character.setBirthdate(this.birthdate);
        character.setDescription(this.description);
        character.setPhrases(this.phrases);
        character.setImageURL(this.imageURL);
        return character;
    }
}

