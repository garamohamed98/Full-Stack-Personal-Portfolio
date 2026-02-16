package com.tnevents_pub.tn_events_pub.common.exception;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationException(
            MethodArgumentNotValidException exception,
            HttpServletRequest request
    ){
        List<Map<String, String>> errors =
                exception.getBindingResult()
                        .getFieldErrors()
                        .stream()
                        .map(
                                fieldError -> Map.of(
                                        "field", fieldError.getField(),
                                        "defaultMessage", fieldError.getDefaultMessage()
                                )
                        )
                        .toList();
        Map<String, Object> response = new HashMap<>();
        response.put("status", HttpStatus.BAD_REQUEST.value());
        response.put("message", "Validation failed for object='" +
                exception.getBindingResult().getObjectName() +
                "'. Error count: " + exception.getBindingResult().getErrorCount());
        response.put("errors", errors);
        response.put("path", request.getRequestURI());
        response.put("timestamp", LocalDateTime.now());

        return ResponseEntity.badRequest().body(response);
    }

    @ExceptionHandler(PasswordMismatchException.class)
    public ResponseEntity<ErrorResponse> handlePasswordMismatch(PasswordMismatchException exception){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .error("PASSWORD_MISMATCH")
                .message(exception.getMessage())
                .status(HttpStatus.BAD_REQUEST)
                .build();
        return ResponseEntity.badRequest().body(errorResponse);
    }

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<Map<String, Object>> handleBadCredentials(BadCredentialsException exception, HttpServletRequest request){
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now());
        body.put("status", HttpStatus.BAD_REQUEST.value());
        body.put("error", "Bad Request");
        body.put("message", exception.getMessage());
        body.put("path", request.getRequestURI());
        return ResponseEntity.badRequest().body(body);
    }

    @ExceptionHandler(AppUserNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleAppUserNotFound(AppUserNotFoundException exception){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .error("USER_NOT_FOUND")
                .message(exception.getMessage())
                .status(HttpStatus.NOT_FOUND)
                .build();
        return ResponseEntity.status(errorResponse.getStatus()).body(errorResponse);
    }

    @ExceptionHandler(EmailConfigNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleEmailConfigNotFound(EmailConfigNotFoundException exception){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .error("EMAIL_CONFIG_NOT_FOUND")
                .message(exception.getMessage())
                .status(HttpStatus.NOT_FOUND)
                .build();
        return ResponseEntity.status(errorResponse.getStatus()).body(errorResponse);
    }

    @ExceptionHandler(ServiceOrderNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleServiceOrderNotFound(ServiceOrderNotFoundException exception){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .error("SERVICE_ORDER_NOT_FOUND")
                .message(exception.getMessage())
                .status(HttpStatus.NOT_FOUND)
                .build();
        return ResponseEntity.status(errorResponse.getStatus()).body(errorResponse);
    }

    @ExceptionHandler(TokenNotFoundException.class)
    public ResponseEntity<ErrorResponse> handelTokenNotFound(TokenNotFoundException exception){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .error("TOKEN_NOT_FOUND")
                .message(exception.getMessage())
                .status(HttpStatus.NOT_FOUND)
                .build();
        return ResponseEntity.status(errorResponse.getStatus()).body(errorResponse);
    }

    @ExceptionHandler(ContactMessageNotFoundException.class)
    public ResponseEntity<ErrorResponse> handelContactMessageNotFound(ContactMessageNotFoundException exception){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .error("CONTACT_MESSAGE_NOT_FOUND")
                .message(exception.getMessage())
                .status(HttpStatus.NOT_FOUND)
                .build();
        return ResponseEntity.status(errorResponse.getStatus()).body(errorResponse);
    }

    @ExceptionHandler(ServiceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handelServiceMessageNotFound(ServiceNotFoundException exception){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .error("SERVICE_NOT_FOUND")
                .message(exception.getMessage())
                .status(HttpStatus.NOT_FOUND)
                .build();
        return ResponseEntity.status(errorResponse.getStatus()).body(errorResponse);
    }

    @ExceptionHandler(ServicePackageNotFoundException.class)
    public ResponseEntity<ErrorResponse> handelServicePackageMessageNotFound(ServicePackageNotFoundException exception){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .error("SERVICE_PACKAGE_NOT_FOUND")
                .message(exception.getMessage())
                .status(HttpStatus.NOT_FOUND)
                .build();
        return ResponseEntity.status(errorResponse.getStatus()).body(errorResponse);
    }

    @ExceptionHandler(ContactMessageCreationFailedException.class)
    public ResponseEntity<ErrorResponse> handelContactMessageCreationFailed(ContactMessageCreationFailedException exception){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .error("CONTACT_MESSAGE_CREATION_FAILED")
                .message(exception.getMessage())
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .build();
        return ResponseEntity.status(errorResponse.getStatus()).body(errorResponse);
    }

    @ExceptionHandler(DatabaseOperationException.class)
    public ResponseEntity<ErrorResponse> handelDatabaseOperationFailed(DatabaseOperationException exception){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .error("DATABASE_OPERATION_FAILED")
                .message(exception.getMessage())
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .build();
        return ResponseEntity.status(errorResponse.getStatus()).body(errorResponse);
    }

    @ExceptionHandler(EncryptionFailedException.class)
    public ResponseEntity<ErrorResponse> handelEncryptionFailed(EncryptionFailedException exception){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .error("ENCRYPTION_FAILED")
                .message(exception.getMessage())
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .build();
        return ResponseEntity.status(errorResponse.getStatus()).body(errorResponse);
    }
}
