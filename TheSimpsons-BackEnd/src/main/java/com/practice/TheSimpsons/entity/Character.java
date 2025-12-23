package com.practice.TheSimpsons.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Table(name = "characters")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Character {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "name", length = 100, nullable = false)
    private String name;

    @Column(name = "age")
    private Integer age;

    @Column(name = "occupation", length = 150)
    private String occupation;

    @Column(name = "birthdate")
    private LocalDate birthdate;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "phrases", columnDefinition = "TEXT")
    private String phrases;

    @Column(name = "imageURL", length = 255)
    private String imageURL;
}

