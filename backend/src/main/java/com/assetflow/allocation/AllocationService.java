package com.assetflow.allocation;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AllocationService {
    private final AllocationRepository allocationRepository;

    public AllocationService(AllocationRepository allocationRepository) {
        this.allocationRepository = allocationRepository;
    }

    public List<Allocation> getAll() {
        return allocationRepository.findAll();
    }

    public Allocation save(Allocation allocation) {
        return allocationRepository.save(allocation);
    }

    public void delete(Long id) {
        allocationRepository.deleteById(id);
    }
}
