
package com.example.SpringSecurity;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    @GetMapping("/home")
    public String hello(HttpServletRequest request) {

        CsrfToken csrfToken =
                (CsrfToken) request.getAttribute("_csrf");

        return "Welcome to SecurePortal! Token: " + csrfToken.getToken();
    }

    @GetMapping("/csrf-token")
    public CsrfToken csrfInfo(HttpServletRequest request) {
        return (CsrfToken) request.getAttribute("_csrf");
    }

    @GetMapping("/dashboard")
    public String dashboard() {
        return "SecurePortal dashboard is available to authenticated users.";
    }

    @PostMapping("/about")
    public String about() {
        return "Greetings from SecurePortal!";
    }
}
