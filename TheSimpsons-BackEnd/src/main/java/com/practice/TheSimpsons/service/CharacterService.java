package com.practice.TheSimpsons.service;

import com.practice.TheSimpsons.dto.CharacterDTO;
import com.practice.TheSimpsons.entity.Character;
import com.practice.TheSimpsons.repository.CharacterRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CharacterService {

    private final CharacterRepository characterRepository;

    public List<CharacterDTO> findAll() {
        return characterRepository.findAll().stream()
                .map(CharacterDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public Optional<CharacterDTO> findById(Integer id) {
        return characterRepository.findById(id)
                .map(CharacterDTO::fromEntity);
    }

    @Transactional
    public CharacterDTO save(CharacterDTO characterDTO) {
        Character character = characterDTO.toEntity();
        Character savedCharacter = characterRepository.save(character);
        return CharacterDTO.fromEntity(savedCharacter);
    }
    
    @Transactional
    public CharacterDTO update(Integer id, CharacterDTO characterDTO) {
        Character character = characterRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Character not found with id: " + id));

        character.setName(characterDTO.getName());
        character.setAge(characterDTO.getAge());
        character.setOccupation(characterDTO.getOccupation());
        character.setBirthdate(characterDTO.getBirthdate());
        character.setDescription(characterDTO.getDescription());
        character.setPhrases(characterDTO.getPhrases());
        character.setImageURL(characterDTO.getImageURL());

        Character updatedCharacter = characterRepository.save(character);
        return CharacterDTO.fromEntity(updatedCharacter);
    }

    public void deleteById(Integer id) {
        if (!characterRepository.existsById(id)) {
            throw new RuntimeException("Character not found with id: " + id);
        }
        characterRepository.deleteById(id);
    }
}

