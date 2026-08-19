package com.Kpop.api.Entity;

import com.Kpop.api.Enum.Agencia;
import com.Kpop.api.Enum.PosicaoPrincipal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "idols")
public class Idol {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nomePalco;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Agencia agencia;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PosicaoPrincipal posicaoPrincipal;

    @Column(nullable = false)
    private Integer idade;

  
    public Idol() {}

    public Idol(String nomePalco, Agencia agencia, PosicaoPrincipal posicaoPrincipal, Integer idade) {
        this.nomePalco = nomePalco;
        this.agencia = agencia;
        this.posicaoPrincipal = posicaoPrincipal;
        this.idade = idade;
    }

  
    public Long getId() { 
    	return id; 
    }
    public void setId(Long id) { 
    	this.id = id; 
    }
    public String getNomePalco() {
    	return nomePalco; 
    }
    public void setNomePalco(String nomePalco) {
    	this.nomePalco = nomePalco; 
    }
    public Agencia getAgencia() {
    	return agencia;
    }
    public void setAgencia(Agencia agencia) { 
    	this.agencia = agencia; 
    }
    public PosicaoPrincipal getPosicaoPrincipal() { 
    	return posicaoPrincipal; 
    }
    public void setPosicaoPrincipal(PosicaoPrincipal posicaoPrincipal) { 
    	this.posicaoPrincipal = posicaoPrincipal; 
    }
    public Integer getIdade() {
    	return idade; 
    }
    public void setIdade(Integer idade) {
    	this.idade = idade;
    }
}