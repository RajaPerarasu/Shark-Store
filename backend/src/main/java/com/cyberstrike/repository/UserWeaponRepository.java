package com.cyberstrike.repository;

import com.cyberstrike.entity.UserWeapon;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserWeaponRepository extends JpaRepository<UserWeapon, Long> {
    List<UserWeapon> findByUserId(Long userId);
    Optional<UserWeapon> findByUserIdAndWeaponId(Long userId, Long weaponId);
}
