import { useEffect, useId } from 'react';
import { COMPANY_INFO, SITE_LINKS } from '../data/unimeetData';

export default function Modal({ modal, onClose }) {
  const titleId = useId();

  useEffect(() => {
    if (!modal) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        {modal.type === 'submit' && (
          <>
            <h3 id={titleId}>🏆 망한 시간표 대회 응모 방법</h3>
            <p>
              1. 에브리타임 시간표 캡처 후 유니밋 공식 인스타그램(
              <strong>@unimeet_official</strong>) 스토리 태그 또는 DM으로 보내주세요.
              <br />
              <br />
              2. 유니밋 앱 가입 후 학교 웹메일 인증을 완료하면 커피 기프티콘 당첨 확률이 2배로 적용됩니다.
            </p>
            <div className="modal-actions">
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-store btn-black btn-flex btn-sm"
              >
                인스타그램으로 제보하기
              </a>
              <button
                type="button"
                className="btn-store btn-white btn-sm"
                onClick={onClose}
              >
                닫기
              </button>
            </div>
          </>
        )}

        {modal.type === 'terms' && (
          <>
            <h3 id={titleId}>유니밋 서비스 이용약관</h3>
            <p>
              본 서비스는 대한민국 소재 대학교 재학생 및 졸업생 웹메일 인증을 완료한 회원을 대상으로 제공되는 캠퍼스 소셜·매칭 플랫폼입니다. 타인의 학적 정보를 도용하거나 건전한 커뮤니티 질서를 저해하는 행위는 즉시 영구 이용 제한 조치됩니다.
            </p>
            <button
              type="button"
              className="btn-store btn-white btn-full"
              onClick={onClose}
            >
              닫기
            </button>
          </>
        )}

        {modal.type === 'privacy' && (
          <>
            <h3 id={titleId}>개인정보처리방침</h3>
            <p>
              유니밋(UniMeet)은 대학 신원 인증을 위한 학교 이메일 및 서비스 제공에 필요한 최소한의 프로필 정보만을 암호화하여 안전하게 보관하며, 회원 탈퇴 시 지체 없이 파기합니다. 개인정보 보호 문의: {COMPANY_INFO.email}
            </p>
            <button
              type="button"
              className="btn-store btn-white btn-full"
              onClick={onClose}
            >
              닫기
            </button>
          </>
        )}
      </div>
    </div>
  );
}
