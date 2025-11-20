package com.infosys.inventoryApplication.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.infosys.inventoryApplication.bean.InventoryUser;

public interface InventoryUserRepository extends JpaRepository<InventoryUser, String> {

}
