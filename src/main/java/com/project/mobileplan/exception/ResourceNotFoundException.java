package com.project.mobileplan.exception;



//@ResponseStatus(HttpStatus.NOT_FOUND) // Maps this exception to HTTP 404
public class ResourceNotFoundException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
