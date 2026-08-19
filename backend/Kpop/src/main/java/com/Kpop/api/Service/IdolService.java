package com.Kpop.api.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Kpop.api.Entity.Idol;
import com.Kpop.api.Enum.PosicaoPrincipal;
import com.Kpop.api.Repository.IdolRepository;

@Service
public class IdolService {

    @Autowired
    private IdolRepository repository;

    public Idol salvar(Idol idol) {
        validarRegrasDeNegocio(idol);
        return repository.save(idol);
    }

    public List<Idol> listarTodos() {
        return repository.findAll();
    }

    public Optional<Idol> buscarPorId(Long id) {
        return repository.findById(id);
    }

    public Idol atualizar(Long id, Idol idolAtualizado) {
        if (!repository.existsById(id)) {
            throw new IllegalArgumentException("Idol não encontrado.");
        }
        
        idolAtualizado.setId(id);
        validarRegrasDeNegocio(idolAtualizado);

        return repository.save(idolAtualizado);
    }

    public void deletar(Long id) {
        if (!repository.existsById(id)) {
            throw new IllegalArgumentException("Idol não encontrado.");
        }
        repository.deleteById(id);
    }

    private void validarRegrasDeNegocio(Idol idol) {
        // Regra 1: Idade inferior a 14 anos
        if (idol.getIdade() == null || idol.getIdade() < 14) {
            throw new IllegalArgumentException("A idade mínima para cadastro é 14 anos.");
        }

        // Regra 2: Posição "Visual" não pode ter menos que 16 anos
        if (idol.getPosicaoPrincipal() == PosicaoPrincipal.VISUAL && idol.getIdade() < 16) {
            throw new IllegalArgumentException("Idols na posição 'Visual' devem ter no mínimo 16 anos.");
        }

        // Regra 3: Nomes de palco duplicados na mesma agência
        Optional<Idol> existente = repository.findByNomePalcoIgnoreCaseAndAgencia(
                idol.getNomePalco(), idol.getAgencia());

        if (existente.isPresent()) {
            // Garante que bloqueia cadastros novos e edições que colidam com outro idol
            if (idol.getId() == null || !existente.get().getId().equals(idol.getId())) {
                throw new IllegalArgumentException("Já existe um idol com o nome '" + idol.getNomePalco() + "' na agência " + idol.getAgencia() + ".");
            }
        }
    }
}