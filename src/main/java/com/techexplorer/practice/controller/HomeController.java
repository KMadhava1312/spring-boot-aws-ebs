package com.techexplorer.practice.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.techexplorer.practice.exception.MedicineNotFoundException;
import com.techexplorer.practice.model.Medicine;

@RestController
@RequestMapping("/api/medicines")
public class HomeController {

	private final List<Medicine> medicines = List.of(
			new Medicine(1, "Paracetamol", "Pain relief category", 30.00, "Pain Relief"),
			new Medicine(2, "Vitamin C", "Vitamin supplement category", 120.00, "Vitamins"),
			new Medicine(3, "First Aid Kit", "Basic first aid supplies", 250.00, "Healthcare"),
			new Medicine(4, "Digital Thermometer", "Temperature measuring device", 180.00, "Healthcare"),
			new Medicine(5, "Hand Sanitizer", "Hand hygiene product", 75.00, "Personal Care"),
			new Medicine(6, "Face Masks", "Protective face masks", 100.00, "Personal Care"));

	@GetMapping
	public List<Medicine> getAllMedicines() {
		return medicines;
	}

	@GetMapping("/{id}")
	public Medicine getMedicineById(@PathVariable int id) {
		return medicines.stream().filter(medicine -> medicine.getId() == id).findFirst()
				.orElseThrow(() -> new MedicineNotFoundException("Medicine not found with ID: " + id));
	}

	@GetMapping("/search")
	public List<Medicine> searchMedicines(@RequestParam String q) {
		String searchText = q.toLowerCase();
		return medicines.stream().filter(medicine -> medicine.getName().toLowerCase().contains(searchText)
				|| medicine.getCategory().toLowerCase().contains(searchText)).collect(Collectors.toList());
	}
}
