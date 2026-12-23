// 공통 입력칸 (라벨 + 입력칸 + 에러 문구를 한 묶음으로)
// props
//  - label, name : 라벨 글자와 이름 (name은 id로도 쓰여서 라벨과 입력칸이 이어진다)
//  - value, onChange : 입력값과 바뀔 때 실행할 함수 (controlled input)
//  - onBlur  : 칸에서 벗어날 때 실행할 함수 (선택)
//  - error   : 에러 문구. 비어 있으면('') 에러 없음
//  - as      : 'input'(기본) | 'textarea' | 'select'  → 어떤 입력칸을 그릴지
//  - type    : input일 때의 종류 ('text', 'email', 'password', 'date', ...)
//  - options : select일 때의 선택지 [{ value, label }, ...]
//  - rows, placeholder, disabled, autoComplete
function FormField({
  label,
  name,
  value,
  onChange,
  onBlur,
  error = '',
  as = 'input',
  type = 'text',
  options = [],
  rows = 6,
  placeholder = '',
  disabled = false,
  autoComplete,
}) {
  const errorId = `${name}-error`;
  const hasError = error !== '';

  const commonProps = {
    id: name,
    name,
    value,
    onChange,
    onBlur,
    disabled,
    className: hasError ? 'invalid' : '',
    'aria-invalid': hasError,
    'aria-describedby': hasError ? errorId : undefined,
  };

  let control;
  if (as === 'textarea') {
    control = <textarea rows={rows} placeholder={placeholder} {...commonProps} />;
  } else if (as === 'select') {
    control = (
      <select {...commonProps}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  } else {
    control = (
      <input type={type} placeholder={placeholder} autoComplete={autoComplete} {...commonProps} />
    );
  }

  return (
    <div className="form-field">
      {/* htmlFor와 id가 같아서, 라벨을 눌러도 입력칸이 선택된다 */}
      <label htmlFor={name}>{label}</label>
      {control}
      {/* 에러가 없어도 자리를 남겨서 화면이 덜컹거리지 않게 한다 */}
      <p className="field-error" id={errorId}>
        {error}
      </p>
    </div>
  );
}

export default FormField;
