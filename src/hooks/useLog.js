import { useEffect, useState } from 'react';
import { fetchLog } from '../lib/logsApi.js';

// 커스텀 훅: "기록 하나(상세)를 불러오는 일"
// 주소의 id가 바뀌면(예: /logs/1 → /logs/2) 자동으로 다시 불러온다.
// 반환: { log, status, error, reload }
//   log가 null이고 status가 'success'이면 → "그런 기록이 없어요"
function useLog(id) {
  const [reloadCount, setReloadCount] = useState(0); // 이 숫자가 바뀌면 다시 불러온다

  // "지금 어떤 요청의 결과인지"를 이름표(key)로 붙여서 결과를 보관한다
  const [result, setResult] = useState({ key: null, log: null, status: 'loading', error: '' });

  // 지금 요청의 이름표. id나 reloadCount가 바뀌면 이름표도 바뀐다
  const requestKey = `${id}:${reloadCount}`;

  useEffect(() => {
    let ignore = false; // 이 요청의 결과를 버려야 하는지

    async function load() {
      try {
        const log = await fetchLog(id);
        if (ignore) return;
        setResult({ key: requestKey, log, status: 'success', error: '' });
      } catch (err) {
        if (ignore) return;
        console.error(err);
        setResult({
          key: requestKey,
          log: null,
          status: 'error',
          error: '기록을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.',
        });
      }
    }

    load();

    return () => {
      ignore = true; // id가 바뀌거나 화면이 사라지면, 옛 요청의 결과는 버린다
    };
  }, [id, reloadCount, requestKey]); // id가 바뀔 때마다 이 효과가 다시 실행된다

  // 보관된 결과의 이름표가 지금 요청과 다르면, 아직 새 결과가 안 온 것 → 로딩 중
  const isCurrent = result.key === requestKey;
  const status = isCurrent ? result.status : 'loading';

  const reload = () => setReloadCount((count) => count + 1);

  return {
    log: isCurrent ? result.log : null,
    status,
    error: isCurrent ? result.error : '',
    reload,
  };
}

export default useLog;
