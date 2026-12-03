package com.likelion.pungsaeng.domain.auth.controller;

import com.likelion.pungsaeng.domain.auth.repository.RefreshTokenRepository;
import com.likelion.pungsaeng.domain.user.entity.User;
import com.likelion.pungsaeng.domain.user.repository.UserRepository;
import com.likelion.pungsaeng.global.util.CookieUtil;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 로그아웃 통합 테스트 (로컬 MySQL, 테스트마다 롤백)
 */
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class AuthLogoutIntegrationTest {

    private static final String PASSWORD = "password1!";

    @Autowired
    private MockMvc mockMvc;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private RefreshTokenRepository refreshTokenRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    private User user;
    private String refreshToken;

    @BeforeEach
    void setUp() throws Exception {
        String loginId = "it" + UUID.randomUUID().toString().replace("-", "").substring(0, 10);
        user = userRepository.save(User.builder().loginId(loginId).password(passwordEncoder.encode(PASSWORD)).build());

        refreshToken = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"loginId\":\"" + loginId + "\",\"password\":\"" + PASSWORD + "\"}"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getCookie(CookieUtil.REFRESH_TOKEN_COOKIE).getValue();
    }

    private MockHttpServletResponse logout(String token) throws Exception {
        var request = post("/api/v1/auth/logout");
        if (token != null) {
            request.cookie(new Cookie(CookieUtil.REFRESH_TOKEN_COOKIE, token));
        }
        return mockMvc.perform(request)
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("S200"))
                .andReturn().getResponse();
    }

    private void assertCookieDeleted(MockHttpServletResponse response) {
        Cookie cookie = response.getCookie(CookieUtil.REFRESH_TOKEN_COOKIE);
        assertThat(cookie).isNotNull();
        assertThat(cookie.getMaxAge()).isZero();
    }

    @Test
    void 로그아웃하면_Refresh_Token을_지우고_쿠키도_지운다() throws Exception {
        // Access Token 없이 호출
        assertCookieDeleted(logout(refreshToken));

        assertThat(refreshTokenRepository.findByUserId(user.getId())).isEmpty();
    }

    @Test
    void 로그아웃한_토큰으로는_재발급할_수_없다() throws Exception {
        logout(refreshToken);

        mockMvc.perform(post("/api/v1/auth/reissue").cookie(new Cookie(CookieUtil.REFRESH_TOKEN_COOKIE, refreshToken)))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("AUTH003"));
    }

    @Test
    void 쿠키가_없거나_이미_로그아웃했어도_200() throws Exception {
        assertCookieDeleted(logout(null));
        logout(refreshToken);
        assertCookieDeleted(logout(refreshToken));
    }

    @Test
    void 다른_토큰으로_로그아웃해도_내_세션은_유지된다() throws Exception {
        logout("not-a-jwt");

        assertThat(refreshTokenRepository.findByUserId(user.getId())).isPresent();
    }
}
