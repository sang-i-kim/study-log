import useForm from '../hooks/useForm.js';
import FormField from './FormField.jsx';
import Button from './Button.jsx';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 입력값을 검사해서 "에러가 있는 칸"만 담아 돌려준다 (문제가 없으면 {})
function validateAuthForm(values, mode) {
  const errors = {};
  const email = values.email.trim();

  if (email === '') {
    errors.email = '이메일을 입력해 주세요.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = '올바른 이메일 형식이 아니에요. (예: hello@example.com)';
  }

  if (values.password === '') {
    errors.password = '비밀번호를 입력해 주세요.';
  } else if (mode === 'signup' && values.password.length < 6) {
    errors.password = '비밀번호는 6자 이상으로 만들어 주세요.';
  }

  if (mode === 'signup') {
    if (values.passwordConfirm === '') {
      errors.passwordConfirm = '비밀번호를 한 번 더 입력해 주세요.';
    } else if (values.passwordConfirm !== values.password) {
      errors.passwordConfirm = '비밀번호가 서로 달라요.';
    }
  }

  return errors;
}

// 로그인/회원가입에 같이 쓰는 폼
// props
//  - mode        : 'login' | 'signup'   (signup이면 "비밀번호 확인" 칸이 생긴다)
//  - onSubmit    : 검사를 통과했을 때 실행할 함수. { email, password }를 받는다
//  - submitting  : 제출 중인지 (true면 버튼이 돌고 눌리지 않는다)
//  - submitError : 서버가 거절했을 때 보여 줄 문구
//  - notice      : 성공 안내 문구 (예: "확인 메일을 보냈어요")
//  - info        : 참고 안내 문구 (예: "로그인이 필요한 페이지예요")
function AuthForm({ mode, onSubmit, submitting = false, submitError = '', notice = '', info = '' }) {
  const isSignup = mode === 'signup';

  const { values, errors, handleChange, handleBlur, handleSubmit } = useForm({
    initialValues: { email: '', password: '', passwordConfirm: '' },
    validate: (formValues) => validateAuthForm(formValues, mode),
  });

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {info && (
        <p className="form-banner form-banner-info" role="status">
          {info}
        </p>
      )}
      {submitError && (
        <p className="form-banner form-banner-error" role="alert">
          {submitError}
        </p>
      )}
      {notice && (
        <p className="form-banner form-banner-success" role="status">
          {notice}
        </p>
      )}

      <FormField
        label="이메일"
        name="email"
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.email}
        disabled={submitting}
      />
      <FormField
        label="비밀번호"
        name="password"
        type="password"
        autoComplete={isSignup ? 'new-password' : 'current-password'}
        value={values.password}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.password}
        disabled={submitting}
      />
      {isSignup && (
        <FormField
          label="비밀번호 확인"
          name="passwordConfirm"
          type="password"
          autoComplete="new-password"
          value={values.passwordConfirm}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.passwordConfirm}
          disabled={submitting}
        />
      )}

      <Button type="submit" loading={submitting}>
        {isSignup ? '가입하기' : '로그인'}
      </Button>
    </form>
  );
}

export default AuthForm;
