package com.groupgenius.groupgenius_backend.chat;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Value("${app.frontend.url:}")
    private String frontendUrl;

    @Value("${app.dev.origins:}")
    private String devOrigins;

    @Value("${app.allow.dev.origins:false}")
    private boolean allowDevOrigins;

    @Override
    public void configureMessageBroker(MessageBrokerRegistry config) {
        // server -> client destinations
        config.enableSimpleBroker("/ws/group");
        // client -> server destinations
        config.setApplicationDestinationPrefixes("/ws/app");
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        List<String> allowedOrigins = new ArrayList<>();
        if (frontendUrl != null && !frontendUrl.isBlank()) {
            allowedOrigins.add(frontendUrl);
        }
        if (allowDevOrigins && devOrigins != null && !devOrigins.isBlank()) {
            Arrays.stream(devOrigins.split(","))
                    .map(String::trim)
                    .filter(origin -> !origin.isEmpty())
                    .forEach(allowedOrigins::add);
        }

        registry.addEndpoint("/ws-chat")
                .setAllowedOriginPatterns(allowedOrigins.toArray(new String[0]))
                .withSockJS();
    }
}
