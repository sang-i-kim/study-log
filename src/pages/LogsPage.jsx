import { useState } from 'react';
import Button from '../components/Button.jsx';
import FormField from '../components/FormField.jsx';
import StatusView from '../components/StatusView.jsx';

// ⚠️ 4단계 "UI 컴포넌트 미리보기"용 임시 화면입니다.
// 5단계에서 진짜 목록 화면(훅 + 컴포넌트)으로 바꿀 거예요.

const SCENARIOS = [
  { value: 'loading', label: '로딩' },
  { value: 'success', label: '성공' },
  { value: 'empty', label: '빈 상태' },
  { value: 'error', label: '에러' },
];

const CATEGORY_OPTIONS = [
  { value: '', label: '분류를 선택하세요' },
  { value: 'Docker', label: 'Docker' },
  { value: 'Git/GitHub', label: 'Git/GitHub' },
  { value: 'Python', label: 'Python' },
  { value: 'HTML/CSS', label: 'HTML/CSS' },
  { value: 'JavaScript', label: 'JavaScript' },
  { value: 'React', label: 'React' },
  { value: '기타', label: '기타' },
];

const FAKE_LOGS = [
  { id: 1, category: 'HTML/CSS', title: 'Flexbox와 Grid의 차이' },
  { id: 2, category: 'JavaScript', title: 'fetch와 async/await' },
  { id: 3, category: 'Git/GitHub', title: 'git push로 GitHub에 올리기' },
];

function LogsPage() {
  const [scenario, setScenario] = useState('loading'); // 지금 보고 싶은 상태
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');

  // 가짜 상태를 StatusView가 이해하는 모양으로 바꾼다
  const logs = scenario === 'empty' ? [] : FAKE_LOGS;
  const status = scenario === 'loading' || scenario === 'error' ? scenario : 'success';

  // 입력값이 바뀔 때마다 새로 계산되는 에러 문구
  const titleError = title.trim() === '' ? '제목을 입력해 주세요.' : '';
  const categoryError = category === '' ? '분류를 선택해 주세요.' : '';

  const handleFakeSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500); // 1.5초 뒤 저장 끝난 척
  };

  return (
    <section>
      <h1 className="page-title">UI 컴포넌트 미리보기</h1>
      <p>⚠️ 4단계 확인용 임시 화면이에요. 5단계에서 진짜 목록으로 바꿉니다.</p>

      <h2>1. 상태 화면 (StatusView)</h2>
      <div className="button-row">
        {SCENARIOS.map(({ value, label }) => (
          <Button
            key={value}
            variant={scenario === value ? 'primary' : 'outline'}
            onClick={() => setScenario(value)}
          >
            {label}
          </Button>
        ))}
      </div>
      <div className="demo-box">
        <StatusView
          status={status}
          isEmpty={logs.length === 0}
          error="서버에 연결하지 못했어요."
          onRetry={() => setScenario('success')}
          emptyActionLabel="새 기록 쓰기"
          emptyActionTo="/logs/new"
        >
          <ul>
            {logs.map((log) => (
              <li key={log.id}>
                [{log.category}] {log.title}
              </li>
            ))}
          </ul>
        </StatusView>
      </div>

      <h2>2. 버튼 (Button)</h2>
      <div className="button-row">
        <Button>기본</Button>
        <Button variant="outline">테두리</Button>
        <Button variant="danger">삭제</Button>
        <Button disabled>비활성</Button>
        <Button loading={saving} onClick={handleFakeSave}>
          {saving ? '저장 중...' : '저장 (눌러 보세요)'}
        </Button>
      </div>

      <h2>3. 입력칸 (FormField)</h2>
      <div className="demo-box">
        <FormField
          label="제목"
          name="demo-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          error={titleError}
          placeholder="예: Flexbox와 Grid의 차이"
        />
        <FormField
          label="분류"
          name="demo-category"
          as="select"
          options={CATEGORY_OPTIONS}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          error={categoryError}
        />
      </div>
    </section>
  );
}

export default LogsPage;
