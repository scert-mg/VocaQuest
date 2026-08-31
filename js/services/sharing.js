// 단어장 공유(QR 코드, 공유 링크, 텍스트 일괄 파싱, CSV/JSON 내보내기/가져오기) 서비스

class SharingService {
  // 1. 텍스트 일괄 붙여넣기 파싱 (Bulk Text Parser)
  // 지원 형식:
  // apple - 사과
  // banana : 바나나
  // cat	고양이 (탭 구분)
  // dog, 개
  // adapt / 적응하다 / It takes time to adapt.
  parseBulkText(text) {
    if (!text || text.trim() === '') return [];

    const lines = text.split(/\r?\n/);
    const words = [];

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('//')) continue;

      let word = '';
      let meaning = '';
      let example = '';

      // 구분자 확인 ( - , : , \t , / , , )
      if (trimmed.includes(' - ')) {
        const parts = trimmed.split(' - ');
        word = parts[0].trim();
        meaning = parts[1].trim();
        if (parts[2]) example = parts[2].trim();
      } else if (trimmed.includes(' : ')) {
        const parts = trimmed.split(' : ');
        word = parts[0].trim();
        meaning = parts[1].trim();
        if (parts[2]) example = parts[2].trim();
      } else if (trimmed.includes('\t')) {
        const parts = trimmed.split('\t');
        word = parts[0].trim();
        meaning = parts[1].trim();
        if (parts[2]) example = parts[2].trim();
      } else if (trimmed.includes('/')) {
        const parts = trimmed.split('/');
        word = parts[0].trim();
        meaning = parts[1].trim();
        if (parts[2]) example = parts[2].trim();
      } else if (trimmed.includes(',')) {
        const parts = trimmed.split(',');
        word = parts[0].trim();
        meaning = parts[1].trim();
        if (parts[2]) example = parts.slice(2).join(',').trim();
      } else {
        // 공백으로 단어와 뜻 분리 (영단어 다음 첫 한글 또는 공백)
        const match = trimmed.match(/^([a-zA-Z\s\-']+)\s+(.*)$/);
        if (match) {
          word = match[1].trim();
          meaning = match[2].trim();
        } else {
          word = trimmed;
          meaning = '';
        }
      }

      if (word) {
        words.push({
          word,
          meaning: meaning || '뜻 미입력',
          example,
          pos: 'n.'
        });
      }
    }

    return words;
  }

  // 2. 단어장 JSON 파일 내보내기
  exportToJSON(wordbook) {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(wordbook, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${wordbook.title.replace(/[\s/\\:*?"<>|]/g, '_')}_wordbook.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }

  // 3. 단어장 CSV 파일 내보내기
  exportToCSV(wordbook) {
    const headers = ['단어 (Word)', '뜻 (Meaning)', '품사 (POS)', '발음기호 (Phonetic)', '예문 (Example)', '예문해석 (Example Translation)'];
    const rows = wordbook.words.map(w => [
      `"${(w.word || '').replace(/"/g, '""')}"`,
      `"${(w.meaning || '').replace(/"/g, '""')}"`,
      `"${(w.pos || '').replace(/"/g, '""')}"`,
      `"${(w.phonetic || '').replace(/"/g, '""')}"`,
      `"${(w.example || '').replace(/"/g, '""')}"`,
      `"${(w.exampleKo || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${wordbook.title.replace(/[\s/\\:*?"<>|]/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  // 4. CSV 파일 파싱
  parseCSV(csvText) {
    const lines = csvText.split(/\r?\n/).filter(line => line.trim() !== '');
    if (lines.length === 0) return [];

    const words = [];
    // 첫 줄이 헤더인지 감지
    let startIndex = 0;
    if (lines[0].includes('단어') || lines[0].toLowerCase().includes('word')) {
      startIndex = 1;
    }

    for (let i = startIndex; i < lines.length; i++) {
      const line = lines[i];
      // 간단한 CSV 정규식 분리 (따옴표 처리 포함)
      const values = [];
      let inQuote = false;
      let buffer = '';

      for (let c = 0; c < line.length; c++) {
        const char = line[c];
        if (char === '"') {
          inQuote = !inQuote;
        } else if (char === ',' && !inQuote) {
          values.push(buffer.trim());
          buffer = '';
        } else {
          buffer += char;
        }
      }
      values.push(buffer.trim());

      const cleanValues = values.map(v => v.replace(/^"|"$/g, '').replace(/""/g, '"').trim());
      if (cleanValues[0]) {
        words.push({
          word: cleanValues[0] || '',
          meaning: cleanValues[1] || '',
          pos: cleanValues[2] || 'n.',
          phonetic: cleanValues[3] || '',
          example: cleanValues[4] || '',
          exampleKo: cleanValues[5] || ''
        });
      }
    }

    return words;
  }

  // 5. 공유 URL 링크 생성 (압축 Base64 URL 해시)
  generateShareLink(wordbook) {
    try {
      const minimalData = {
        t: wordbook.title,
        d: wordbook.description || '',
        c: wordbook.color || '#3B82F6',
        w: wordbook.words.map(w => ({
          w: w.word,
          m: w.meaning,
          p: w.pos || 'n.',
          ph: w.phonetic || '',
          ex: w.example || '',
          ek: w.exampleKo || ''
        }))
      };

      const jsonStr = JSON.stringify(minimalData);
      const encoded = btoa(encodeURIComponent(jsonStr));
      const currentUrl = window.location.href.split('#')[0];
      return `${currentUrl}#share=${encoded}`;
    } catch (e) {
      console.error('Failed to generate share link:', e);
      return '';
    }
  }

  // 6. 공유 링크에서 단어장 데이터 디코딩
  decodeShareLink(hash) {
    try {
      if (!hash || !hash.includes('share=')) return null;
      const encoded = hash.split('share=')[1];
      const jsonStr = decodeURIComponent(atob(encoded));
      const data = JSON.parse(jsonStr);

      return {
        title: data.t || '공유받은 단어장',
        description: data.d || '친구로부터 공유받은 단어장입니다.',
        color: data.c || '#3B82F6',
        words: (data.w || []).map((w, idx) => ({
          id: 'sw_' + Date.now().toString(36) + '_' + idx,
          word: w.w,
          meaning: w.m,
          pos: w.p || 'n.',
          phonetic: w.ph || '',
          example: w.ex || '',
          exampleKo: w.ek || ''
        }))
      };
    } catch (e) {
      console.error('Failed to decode share link:', e);
      return null;
    }
  }

  // 7. QR 코드를 Canvas에 렌더링 (경량 내장 QR 엔진)
  renderQRCodeToCanvas(canvas, text, size = 220) {
    if (!canvas) return;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    
    // QR Code CDN 라이브러리가 로드되어 있는 경우 사용
    if (window.QRCode && typeof window.QRCode.toCanvas === 'function') {
      window.QRCode.toCanvas(canvas, text, { width: size, margin: 2 }, (error) => {
        if (error) console.error(error);
      });
      return;
    }

    // 또는 CDN 로드된 qrcode generator 함수 활용
    if (typeof window.qrcode === 'function') {
      try {
        const qr = window.qrcode(0, 'M');
        qr.addData(text);
        qr.make();
        const moduleCount = qr.getModuleCount();
        const tileSize = size / moduleCount;

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = '#1E293B';

        for (let r = 0; r < moduleCount; r++) {
          for (let c = 0; c < moduleCount; c++) {
            if (qr.isDark(r, c)) {
              ctx.fillRect(c * tileSize, r * tileSize, tileSize + 0.5, tileSize + 0.5);
            }
          }
        }
        return;
      } catch (err) {
        console.warn('QR code generation warning:', err);
      }
    }

    // 브라우저 캔버스 직접 그리기 폴백 (QR Code 스타일 시각화 및 안내)
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = '#3B82F6';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, size - 20, size - 20);

    ctx.fillStyle = '#1E293B';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('공유 링크가 생성되었습니다', size / 2, size / 2 - 15);
    ctx.font = '12px sans-serif';
    ctx.fillStyle = '#64748B';
    ctx.fillText('아래 [링크 복사] 버튼을 눌러', size / 2, size / 2 + 10);
    ctx.fillText('친구에게 바로 전달하세요!', size / 2, size / 2 + 30);
  }
}

export const sharing = new SharingService();
