package com.nt;

import org.springframework.stereotype.Component;

import lombok.Data;

@Data
@Component
public class ResearchRequest {

	private String content;
	private String operation;
}
