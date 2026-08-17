package com.cyberstrike.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "weapons")
public class Weapon {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private Integer damage;

    @Column(name = "fire_rate", nullable = false)
    private Integer fireRate;

    @Column(name = "reload_time", nullable = false)
    private Double reloadTime;

    @Column(columnDefinition = "TEXT")
    private String description;

    public Weapon() {}

    public Weapon(String name, Integer damage, Integer fireRate, Double reloadTime, String description) {
        this.name = name;
        this.damage = damage;
        this.fireRate = fireRate;
        this.reloadTime = reloadTime;
        this.description = description;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Integer getDamage() { return damage; }
    public void setDamage(Integer damage) { this.damage = damage; }

    public Integer getFireRate() { return fireRate; }
    public void setFireRate(Integer fireRate) { this.fireRate = fireRate; }

    public Double getReloadTime() { return reloadTime; }
    public void setReloadTime(Double reloadTime) { this.reloadTime = reloadTime; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
