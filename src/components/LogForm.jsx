import { Link } from 'react-router';
import useForm from '../hooks/useForm.js';
import FormField from './FormField.jsx';
import Button from './Button.jsx';
import LogCard from './LogCard.jsx';
import {
  CATEGORY_OPTIONS,
  UNDERSTANDING_OPTIONS,
  CONTENT_MAX_LENGTH,
} from '../lib/constants.js';
import { validateLogForm } from '../lib/logFormUtils.js';

// select 맨 위에 "선택해 주세요" 안내 항목을 붙인다
const CATEGORY_CHOICES = [{ value: '', label: '분류를 선택해 주세요' }, ...CATEGORY_OPTIONS];
const UNDERSTANDING_CHOICES = [{ value: '', label: '이해도를 선택해 주세요' }, ...UNDERSTANDING_OPTIONS];

// 학습 기록을 쓰는 폼 (등록과 수정에서 함께 쓴다)
// props
//  - initialValues : 처음 입력값 { title, category, content, understanding, studied_on }
//  - onSubmit      : 검사를 통과했을 때 실행할 함수 (입력값을 받는다)
//  - submitting    : 저장 중인지 (true면 버튼이 돌고 입력칸이 잠긴다)
//  - submitError   : 서버가 거절했을 때 보여 줄 문구
//  - submitLabel   : 저장 버튼 글자
//  - cancelTo      : [취소]를 누르면 갈 주소
function LogForm({
  initialValues,
  onSubmit,
  submitting = false,
  submitError = '',
  submitLabel = '저장하기',
  cancelTo = '/logs',
}) {
  const { values, errors, handleChange, handleBlur, handleSubmit } = useForm({
    initialValues,
    validate: validateLogForm,
  });

  // 입력값이 바뀔 때마다 "미리보기 카드"가 다시 그려진다 (입력값 → 화면)
  const previewLog = {
    id: 0,
    title: values.title.trim() || '제목을 입력하세요',
    category: values.category || '분류',
    content: values.content.trim() || '배운 내용이 여기에 요약돼서 보여요.',
    understanding: Number(values.understanding) || 0,
    studied_on: values.studied_on,
  };

  return (
    <form className="log-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {submitError && (
        <p className="form-banner form-banner-error" role="alert">
          {submitError}
        </p>
      )}

      <FormField
        label="제목"
        name="title"
        value={values.title}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.title}
        placeholder="예: Flexbox와 Grid의 차이"
        disabled={submitting}
      />

      <div className="form-row">
        <FormField
          label="분류"
          name="category"
          as="select"
          options={CATEGORY_CHOICES}
          value={values.category}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.category}
          disabled={submitting}
        />
        <FormField
          label="이해도"
          name="understanding"
          as="select"
          options={UNDERSTANDING_CHOICES}
          value={values.understanding}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.understanding}
          disabled={submitting}
        />
      </div>

      <FormField
        label="공부한 날"
        name="studied_on"
        type="date"
        value={values.studied_on}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.studied_on}
        disabled={submitting}
      />

      <FormField
        label="배운 내용"
        name="content"
        as="textarea"
        rows={8}
        value={values.content}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.content}
        placeholder="오늘 배운 내용을 내 말로 적어 보세요."
        disabled={submitting}
      />
      <p className="char-count">
        {values.content.length} / {CONTENT_MAX_LENGTH}글자
      </p>

      <section className="form-preview" aria-label="미리보기">
        <h2 className="form-preview-title">미리보기</h2>
        <LogCard log={previewLog} preview />
      </section>

      <div className="button-row">
        <Button type="submit" loading={submitting}>
          {submitLabel}
        </Button>
        <Link to={cancelTo} className="btn btn-outline">
          취소
        </Link>
      </div>
    </form>
  );
}

export default LogForm;
