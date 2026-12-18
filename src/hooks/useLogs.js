import { useEffect, useState } from 'react';
import { fetchLogs } from '../lib/logsApi.js';

// 커스텀 훅: "학습 기록 목록을 불러오는 일"을 한 곳에 모은다.
// 페이지는 { logs, status, error, reload } 만 받아서 화면을 그리면 된다.
function useLogs() {
  const [logs, setLogs] = useState([]);              // 불러온 기록들
  const [status, setStatus] = useState('loading');   // 'loading' | 'success' | 'error'
  const [error, setError] = useState('');            // 실패했을 때 보여 줄 문구
  const [reloadCount, setReloadCount] = useState(0); // 이 숫자가 바뀌면 다시 불러온다

  useEffect(() => {
    let ignore = false; // 이 요청의 결과를 버려야 하는지 (정리 표시)

    async function load() {
      try {
        const data = await fetchLogs();
        if (ignore) return; // 그 사이 화면이 바뀌었으면 이 결과는 버린다
        setLogs(data);
        setStatus('success');
      } catch (err) {
        if (ignore) return;
        console.error(err); // 개발자용 자세한 에러는 콘솔에
        setError('목록을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.');
        setStatus('error');
      }
    }

    load();

    // 정리(cleanup): 화면이 사라지거나 다시 요청하기 전에 실행된다
    return () => {
      ignore = true;
    };
  }, [reloadCount]); // reloadCount가 바뀔 때마다 이 효과가 다시 실행된다

  // [다시 시도] 버튼용: 로딩 상태로 되돌리고, 숫자를 올려서 효과를 다시 실행시킨다
  const reload = () => {
    setStatus('loading');
    setError('');
    setReloadCount((count) => count + 1);
  };

  return { logs, status, error, reload };
}

export default useLogs;
