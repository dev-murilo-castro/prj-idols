package com.Kpop.api.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Kpop.api.Entity.Idol;
import com.Kpop.api.Enum.Agencia;

@Repository
public interface IdolRepository extends JpaRepository<Idol, Long> {
    Optional<Idol> findByNomePalcoIgnoreCaseAndAgencia(String nomePalco, Agencia agencia);
}