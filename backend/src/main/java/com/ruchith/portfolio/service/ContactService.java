package com.ruchith.portfolio.service;

import com.ruchith.portfolio.dto.ContactMessageDto;
import com.ruchith.portfolio.dto.ContactRequestDto;
import com.ruchith.portfolio.entity.ContactMessageEntity;
import com.ruchith.portfolio.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ContactService {

    private final ContactMessageRepository repository;

    public ContactService(ContactMessageRepository repository) {
        this.repository = repository;
    }

    public ContactMessageDto submitMessage(ContactRequestDto request) {
        ContactMessageEntity entity = new ContactMessageEntity();
        entity.setName(request.name().trim());
        entity.setEmail(request.email().trim().toLowerCase());
        entity.setSubject(request.subject().trim());
        entity.setMessage(request.message().trim());
        entity.setRead(false);

        ContactMessageEntity saved = repository.save(entity);
        return new ContactMessageDto(
                saved.getId(),
                saved.getName(),
                saved.getEmail(),
                saved.getSubject(),
                saved.getMessage(),
                saved.isRead(),
                saved.getCreatedAt()
        );
    }

    @Transactional(readOnly = true)
    public List<ContactMessageDto> getAllMessages() {
        return repository.findAllByOrderByCreatedAtDesc().stream()
                .map(m -> new ContactMessageDto(
                        m.getId(),
                        m.getName(),
                        m.getEmail(),
                        m.getSubject(),
                        m.getMessage(),
                        m.isRead(),
                        m.getCreatedAt()
                ))
                .collect(Collectors.toList());
    }

    public void markAsRead(Long id) {
        repository.findById(id).ifPresent(m -> {
            m.setRead(true);
            repository.save(m);
        });
    }

    public void deleteMessage(Long id) {
        repository.deleteById(id);
    }
}
