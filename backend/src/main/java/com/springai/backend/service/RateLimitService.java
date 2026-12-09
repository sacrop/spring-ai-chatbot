package com.springai.backend.service;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RateLimitService {

    private final Map<String, Bucket> buckets = new ConcurrentHashMap<>();
    private final Bandwidth bandwidth;

    public RateLimitService(Bandwidth bandwidth) {
        this.bandwidth = bandwidth;
    }

    public Bucket resolveBucket(String key) {
        return buckets.computeIfAbsent(key,k->
                Bucket.builder()
                        .addLimit(bandwidth)
                        .build());
    }

    public boolean tryConsume(String key){
        return resolveBucket(key).tryConsume(1);
    }
}
