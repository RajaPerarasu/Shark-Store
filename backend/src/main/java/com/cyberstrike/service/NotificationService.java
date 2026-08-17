package com.cyberstrike.service;

import com.cyberstrike.entity.Notification;
import com.cyberstrike.entity.User;
import com.cyberstrike.exception.ResourceNotFoundException;
import com.cyberstrike.repository.NotificationRepository;
import com.cyberstrike.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationService(NotificationRepository notificationRepository, UserRepository userRepository) {
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    public List<Notification> getUserNotifications(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userEmail));
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
    }

    public void markAsRead(Long notificationId, String userEmail) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found: " + notificationId));

        if (!notification.getUser().getEmail().equalsIgnoreCase(userEmail)) {
            throw new IllegalArgumentException("Unauthorized to update this notification");
        }

        notification.setIsRead(true);
        notificationRepository.save(notification);
    }
}
