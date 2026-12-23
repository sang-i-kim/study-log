// 공통 버튼
// props
//  - variant : 'primary'(기본) | 'outline' | 'danger'  → 색/모양이 달라진다
//  - size    : 'md'(기본) | 'sm'                        → 크기
//  - loading : true면 빙글빙글 돌고 눌리지 않는다 (제출 중 표시)
//  - disabled: true면 눌리지 않는다
//  - type    : 'button'(기본) | 'submit'  → 폼 안에서 제출 버튼으로 쓸 때 'submit'
//  - onClick : 눌렀을 때 실행할 함수
function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  onClick,
  children,
}) {
  const className = [
    'btn',
    `btn-${variant}`,
    size === 'sm' ? 'btn-sm' : '',
    loading ? 'btn-loading' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
    >
      {loading && <span className="spinner spinner-sm" aria-hidden="true" />}
      {children}
    </button>
  );
}

export default Button;
