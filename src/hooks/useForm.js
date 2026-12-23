import { useState } from 'react';

// 커스텀 훅: "폼 입력값 + 검증 에러 + 제출" 관리를 한 곳에 모은다
// (로그인 폼, 회원가입 폼, 나중에 학습 기록 폼이 모두 이 훅을 쓴다)
//
// useForm({ initialValues, validate })
//  - initialValues : 처음 입력값 { email: '', password: '' }
//  - validate      : 입력값을 받아서 "에러가 있는 칸"만 담은 객체를 돌려주는 함수
//                    예) { email: '이메일을 입력해 주세요.' }  (문제가 없으면 {})
function useForm({ initialValues, validate }) {
  const [values, setValues] = useState(initialValues);   // 입력값 (controlled input)
  const [touched, setTouched] = useState({});             // 한 번이라도 벗어난 칸
  const [submitted, setSubmitted] = useState(false);      // 제출을 시도했는지

  // 에러는 따로 기억하지 않고, 입력값이 바뀔 때마다 "계산"한다
  const allErrors = validate(values);

  // 화면에는 "벗어난 칸"이나 "제출을 시도한 뒤"의 에러만 보여 준다
  // (처음 입력을 시작하기도 전에 빨간 글씨가 가득하면 불편하니까)
  const errors = {};
  Object.keys(allErrors).forEach((name) => {
    if (submitted || touched[name]) {
      errors[name] = allErrors[name];
    }
  });

  // 입력할 때마다: 입력값 상태를 바꾼다
  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  // 칸에서 벗어날 때: "이 칸은 만져 봤다"고 기록한다
  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
  };

  // 제출할 때: 기본 동작(새로고침)을 막고, 에러가 없을 때만 onValid를 실행한다
  const handleSubmit = (onValid) => (event) => {
    event.preventDefault();
    setSubmitted(true);

    if (Object.keys(allErrors).length === 0) {
      onValid(values);
    }
  };

  // 입력값을 새로 채우고 에러 표시를 처음 상태로 되돌린다
  const reset = (nextValues = initialValues) => {
    setValues(nextValues);
    setTouched({});
    setSubmitted(false);
  };

  return { values, errors, handleChange, handleBlur, handleSubmit, reset };
}

export default useForm;
