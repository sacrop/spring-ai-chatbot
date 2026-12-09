package com.springai.backend.configuration;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.BandwidthBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.Duration;

@Configuration
public class RateLimitConfig {

    @Bean
    public Bandwidth defaultBandwidth(){
        return BandwidthBuilder.builder()
                .capacity(5)
                .refillIntervally(5, Duration.ofSeconds(5))
                .build();
    }

}
