package com.likelion.pungsaeng.domain.user.controller;

import com.likelion.pungsaeng.domain.user.entity.User;
import com.likelion.pungsaeng.domain.user.repository.UserRepository;
import com.likelion.pungsaeng.global.util.JwtUtil;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

import static org.hamcrest.Matchers.matchesPattern;
import static org.hamcrest.Matchers.nullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 내 정보 조회 통합 테스트 (로컬 MySQL, 테스트마다 롤백)
 */
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class MyInfoIntegrationTest {

    @Autowired
    private MockMvc mockMvc;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private JwtUtil jwtUtil;

    private User me;

    @BeforeEach
    void setUp() {
        String loginId = "it" + UUID.randomUUID().toString().replace("-", "").substring(0, 10);
        me = userRepository.saveAndFlush(User.builder().loginId(loginId).password("hash").build());
    }

    private ResultActions getMyInfo(Long userId) throws Exception {
        return mockMvc.perform(get("/api/v1/users/me")
                .header("Authorization", "Bearer " + jwtUtil.createAccessToken(userId)));
    }

    @Test
    void 내_정보를_조회한다() throws Exception {
        getMyInfo(me.getId())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("S200"))
                .andExpect(jsonPath("$.data.userId").value(me.getId()))
                .andExpect(jsonPath("$.data.loginId").value(me.getLoginId()))
                .andExpect(jsonPath("$.data.totalDiagnosisCount").value(0))
                .andExpect(jsonPath("$.data.title").value("새내기 수험생"))
                .andExpect(jsonPath("$.data.createdAt").value(matchesPattern("\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}")))
                // 비밀번호 해시는 응답에 없다
                .andExpect(jsonPath("$.data.password").doesNotExist());
    }

    @Test
    void 칭호는_누적_진단_횟수로_계산된다() throws Exception {
        for (int i = 0; i < 5; i++) {
            userRepository.increaseDiagnosisCount(me.getId());
        }

        getMyInfo(me.getId())
                .andExpect(jsonPath("$.data.totalDiagnosisCount").value(5))
                .andExpect(jsonPath("$.data.title").value("성실한 탐구자"));
    }

    @Test
    void 토큰이_없으면_401() throws Exception {
        mockMvc.perform(get("/api/v1/users/me"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("AUTH002"));
    }

    @Test
    void 토큰은_유효하지만_탈퇴한_사용자면_401() throws Exception {
        getMyInfo(Long.MAX_VALUE)
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("AUTH002"))
                .andExpect(jsonPath("$.data").value(nullValue()));
    }
}
