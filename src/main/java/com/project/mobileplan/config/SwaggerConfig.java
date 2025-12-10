package com.project.mobileplan.config;


import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {
    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info().title("Training Authentication Service"))
                .addSecurityItem(new SecurityRequirement().addList("TrainingSecurityScheme"))
                .components(new Components().addSecuritySchemes("TrainingSecurityScheme", new SecurityScheme()
                        .name("TrainingSecurityScheme").type(SecurityScheme.Type.HTTP).scheme("basic")));
    }
}
