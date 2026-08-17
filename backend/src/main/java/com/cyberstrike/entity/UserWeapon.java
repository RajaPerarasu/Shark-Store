package com.cyberstrike.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "user_weapons", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"user_id", "weapon_id"})
})
public class UserWeapon {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "weapon_id", nullable = false)
    private Weapon weapon;

    private Boolean unlocked = false;

    public UserWeapon() {}

    public UserWeapon(User user, Weapon weapon, Boolean unlocked) {
        this.user = user;
        this.weapon = weapon;
        this.unlocked = unlocked;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Weapon getWeapon() { return weapon; }
    public void setWeapon(Weapon weapon) { this.weapon = weapon; }

    public Boolean getUnlocked() { return unlocked; }
    public void setUnlocked(Boolean unlocked) { this.unlocked = unlocked; }
}
