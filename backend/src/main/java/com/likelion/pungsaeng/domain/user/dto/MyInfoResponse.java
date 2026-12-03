package com.likelion.pungsaeng.domain.user.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;

import java.time.LocalDateTime;

/**
 * 내 정보 (User 엔티티를 그대로 내보내지 않는다 - 비밀번호 해시 노출 방지)
 */
public record MyInfoResponse(
        Long userId,

        @Schema(example = "tarot123")
        String loginId,

        @Schema(description = "누적 진단 횟수 (전체 기간, 처방전을 삭제해도 줄지 않음)", example = "12")
        int totalDiagnosisCount,

        @Schema(description = "현재 칭호 (누적 진단 횟수로 계산)", example = "노련한 학업 여행자")
        String title,

        @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss")
        LocalDateTime createdAt
) {
}
