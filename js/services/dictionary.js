// =========================================================================
// 온라인 영어 사전 API 연동 & 실시간 번역 및 어휘 자동 추출 서비스
// =========================================================================

export class DictionaryService {
  constructor() {
    this.memoryCache = new Map();
    this.storageKey = 'vq_online_dict_cache';
    this.loadFromStorage();
  }

  loadFromStorage() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        Object.entries(parsed).forEach(([k, v]) => this.memoryCache.set(k, v));
      }
    } catch (e) {
      console.warn('Failed to load dictionary cache from localStorage', e);
    }
  }

  saveToStorage() {
    try {
      const obj = {};
      this.memoryCache.forEach((v, k) => {
        obj[k] = v;
      });
      localStorage.setItem(this.storageKey, JSON.stringify(obj));
    } catch (e) {
      console.warn('Failed to save dictionary cache to localStorage', e);
    }
  }

  isKorean(text) {
    return /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(text);
  }

  async searchWord(query) {
    if (!query || query.trim() === '') return null;
    const cleanWord = query.trim();
    const cacheKey = cleanWord.toLowerCase();

    // 1. 캐시 확인 (0ms 즉시 응답)
    if (this.memoryCache.has(cacheKey)) {
      return this.memoryCache.get(cacheKey);
    }

    // 2. 한글 검색어인 경우 -> 실시간 영한 번역 후 영단어 정보 검색
    if (this.isKorean(cleanWord)) {
      return await this.searchByKorean(cleanWord);
    }

    // 3. 영단어인 경우 -> Free Dictionary API 호출
    return await this.searchByEnglish(cleanWord);
  }

  async searchByEnglish(word) {
    const cleanWord = word.toLowerCase().trim();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    try {
      const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanWord)}`, {
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Word not found in dictionary (status: ${response.status})`);
      }

      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error('Invalid dictionary response format');
      }

      const entry = data[0];

      // 발음 기호 및 원어민 음성 URL 추출
      let phonetic = entry.phonetic || '';
      let audioUrl = '';

      if (Array.isArray(entry.phonetics)) {
        const withAudio = entry.phonetics.find(p => p.audio && p.audio.trim().length > 0);
        if (withAudio) {
          audioUrl = withAudio.audio;
          if (!phonetic && withAudio.text) phonetic = withAudio.text;
        }
        if (!phonetic) {
          const withText = entry.phonetics.find(p => p.text && p.text.trim().length > 0);
          if (withText) phonetic = withText.text;
        }
      }

      // 품사별 정의, 예문, 유의어 추출
      const meanings = [];
      const allSynonyms = new Set();
      const allAntonyms = new Set();
      let primaryMeaning = '';

      if (Array.isArray(entry.meanings)) {
        entry.meanings.forEach(m => {
          const pos = m.partOfSpeech || 'noun';
          const definitions = (m.definitions || []).slice(0, 3).map(d => {
            if (!primaryMeaning && d.definition) {
              primaryMeaning = d.definition;
            }
            return {
              definition: d.definition || '',
              example: d.example || ''
            };
          });

          (m.synonyms || []).forEach(s => allSynonyms.add(s));
          (m.antonyms || []).forEach(a => allAntonyms.add(a));

          meanings.push({
            partOfSpeech: pos,
            definitions
          });
        });
      }

      // 간이 한글 뜻 번역 시도 (MyMemory API)
      let koreanTranslation = '';
      try {
        const transRes = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanWord)}&langpair=en|ko`);
        if (transRes.ok) {
          const transData = await transRes.json();
          if (transData.responseData && transData.responseData.translatedText) {
            const rawTrans = transData.responseData.translatedText;
            if (!rawTrans.toLowerCase().includes('mymemory') && rawTrans !== cleanWord) {
              koreanTranslation = rawTrans;
            }
          }
        }
      } catch (transErr) {
        console.warn('Korean translation fetch failed:', transErr);
      }

      const result = {
        id: 'online_' + cleanWord + '_' + Date.now().toString(36),
        word: entry.word || cleanWord,
        phonetic: phonetic || '',
        audioUrl: audioUrl || '',
        pos: meanings[0]?.partOfSpeech ? this.normalizePos(meanings[0].partOfSpeech) : 'n.',
        meaning: koreanTranslation || primaryMeaning || '실시간 온라인 사전 정의 참조',
        primaryDefinition: primaryMeaning,
        koreanTranslation: koreanTranslation,
        meanings: meanings,
        synonyms: Array.from(allSynonyms).slice(0, 10),
        antonyms: Array.from(allAntonyms).slice(0, 10),
        example: meanings[0]?.definitions[0]?.example || '',
        source: 'Free Dictionary API & Real-time Live Lookup',
        isOnlineFetched: true,
        fetchedAt: new Date().toISOString()
      };

      this.memoryCache.set(cleanWord, result);
      this.saveToStorage();
      return result;
    } catch (error) {
      clearTimeout(timeoutId);
      console.warn(`Online dictionary lookup failed for "${cleanWord}":`, error);
      return null;
    }
  }

  async searchByKorean(koreanQuery) {
    const cleanKo = koreanQuery.trim();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      // 1. MyMemory API를 통해 한글 -> 영단어 번역
      const transRes = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanKo)}&langpair=ko|en`, {
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (!transRes.ok) throw new Error('Translation API failed');
      const transData = await transRes.json();
      const engTranslated = transData.responseData?.translatedText?.trim();

      if (!engTranslated || engTranslated === cleanKo) {
        throw new Error('No English translation found');
      }

      // 번역된 첫 번째 영단어 추출
      const cleanEnglishWord = engTranslated.split(/[,;/.\s]+/)[0].toLowerCase();
      if (!cleanEnglishWord || cleanEnglishWord.length < 2) {
        throw new Error('Invalid translated English word');
      }

      // 2. 해당 영단어로 온라인 사전 상세 검색 수행
      const dictResult = await this.searchByEnglish(cleanEnglishWord);
      if (dictResult) {
        dictResult.meaning = cleanKo;
        dictResult.koreanTranslation = cleanKo;
        this.memoryCache.set(cleanKo.toLowerCase(), dictResult);
        this.saveToStorage();
        return dictResult;
      }

      // 사전 검색 실패 시 기본 번역 결과 반환
      const fallbackResult = {
        id: 'online_ko_' + Date.now().toString(36),
        word: cleanEnglishWord,
        phonetic: '',
        audioUrl: '',
        pos: 'n.',
        meaning: cleanKo,
        primaryDefinition: `English translation for Korean term "${cleanKo}"`,
        koreanTranslation: cleanKo,
        meanings: [
          {
            partOfSpeech: 'general',
            definitions: [{ definition: `Translation for "${cleanKo}"`, example: '' }]
          }
        ],
        synonyms: [],
        antonyms: [],
        example: '',
        source: 'Real-time Translation & Live Lookup',
        isOnlineFetched: true,
        fetchedAt: new Date().toISOString()
      };

      this.memoryCache.set(cleanKo.toLowerCase(), fallbackResult);
      this.saveToStorage();
      return fallbackResult;
    } catch (err) {
      clearTimeout(timeoutId);
      console.warn(`Korean reverse lookup failed for "${cleanKo}":`, err);
      return null;
    }
  }

  normalizePos(pos) {
    const p = (pos || '').toLowerCase();
    if (p.includes('noun')) return 'n.';
    if (p.includes('verb')) return 'v.';
    if (p.includes('adjective') || p.includes('adj')) return 'a.';
    if (p.includes('adverb') || p.includes('adv')) return 'ad.';
    if (p.includes('preposition') || p.includes('prep')) return 'prep.';
    if (p.includes('conjunction') || p.includes('conj')) return 'conj.';
    if (p.includes('interjection')) return 'interj.';
    return p || 'n.';
  }
}

export const dictionary = new DictionaryService();
