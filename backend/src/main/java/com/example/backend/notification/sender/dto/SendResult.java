package com.example.backend.notification.sender.dto;

public record SendResult(boolean success, String error) {

    public static SendResult ok(){
        return new SendResult(true, null);
    }

    public static SendResult fail(String error){
        return new SendResult(false, error);
    }
}
