package com.likelion.pungsaeng.domain.user.service;

import com.likelion.pungsaeng.domain.user.dto.MyInfoResponse;
import com.likelion.pungsaeng.domain.user.entity.User;
import com.likelion.pungsaeng.domain.user.repository.UserRepository;
import com.likelion.pungsaeng.global.exception.CustomException;
import com.likelion.pungsaeng.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MyInfoService {

    private final UserRepository userRepository;

    public MyInfoResponse getMyInfo(Long userId) {
        // 토큰은 유효하지만 탈퇴한 사용자
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.UNAUTHORIZED));

        return new MyInfoResponse(
                user.getId(),
                user.getLoginId(),
                user.getTotalDiagnosisCount(),
                user.getTitle().getLabel(),
                user.getCreatedAt()
        );
    }
}
