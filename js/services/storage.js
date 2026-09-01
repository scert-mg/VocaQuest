// 로컬 스토리지 및 학습 데이터 관리 서비스
const STORAGE_KEYS = {
  WORDBOOKS: 'vq_wordbooks',
  BOOKMARKS: 'vq_bookmarks',
  WRONG_ANSWERS: 'vq_wrong_answers',
  LEARNING_LOGS: 'vq_learning_logs',
  SETTINGS: 'vq_settings',
  STREAK: 'vq_streak',
  RANDOM_STATE: 'vq_random_state'
};

class StorageService {
  constructor() {
    this.initDefaults();
  }

  initDefaults() {
    if (!localStorage.getItem(STORAGE_KEYS.WORDBOOKS)) {
      // 기본 생성되는 예시 나만의 단어장
      const initialWordbooks = [
        {
          id: 'wb_sample_1',
          title: '2022 수능/모의고사 빈출 어휘 10선',
          description: '자주 출제되는 고난도 핵심 단어 모음',
          color: '#EC4899', // Pink
          createdAt: new Date().toISOString(),
          words: [
            {
              id: 'wb_s1_01',
              word: 'ubiquitous',
              phonetic: '/juːˈbɪkwɪtəs/',
              pos: 'a.',
              meaning: '어디에나 있는, 흔한',
              example: 'Smartphones have become ubiquitous in modern society.',
              exampleKo: '스마트폰은 현대 사회에서 어디에나 존재하게 되었다.',
              synonyms: ['omnipresent', 'pervasive'],
              antonyms: ['rare', 'scarce']
            },
            {
              id: 'wb_s1_02',
              word: 'meticulous',
              phonetic: '/məˈtɪkjələs/',
              pos: 'a.',
              meaning: '꼼꼼한, 세심한',
              example: 'She did meticulous research before writing the report.',
              exampleKo: '그녀는 보고서를 작성하기 전에 꼼꼼한 조사를 했다.',
              synonyms: ['thorough', 'diligent', 'precise'],
              antonyms: ['careless', 'sloppy']
            },
            {
              id: 'wb_s1_03',
              word: 'pragmatic',
              phonetic: '/præɡˈmætɪk/',
              pos: 'a.',
              meaning: '실용적인, 실무적인',
              example: 'We need a pragmatic approach to solve this issue.',
              exampleKo: '우리는 이 문제를 해결하기 위해 실용적인 접근법이 필요하다.',
              synonyms: ['practical', 'realistic', 'sensible'],
              antonyms: ['idealistic', 'impractical']
            }
          ]
        }
      ];
      this.saveWordbooks(initialWordbooks);
    }

    if (!localStorage.getItem(STORAGE_KEYS.BOOKMARKS)) {
      this.saveBookmarks([]);
    }

    if (!localStorage.getItem(STORAGE_KEYS.WRONG_ANSWERS)) {
      this.saveWrongAnswers([]);
    }

    if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
      this.saveSettings({
        theme: 'light',
        ttsSpeed: 0.9,
        ttsAccent: 'en-US',
        soundEffects: true
      });
    }

    this.checkAndUpdateStreak();
  }

  // --- 나만의 단어장 관리 ---
  getWordbooks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.WORDBOOKS) || '[]');
    } catch {
      return [];
    }
  }

  saveWordbooks(wordbooks) {
    localStorage.setItem(STORAGE_KEYS.WORDBOOKS, JSON.stringify(wordbooks));
  }

  getWordbookById(id) {
    const wordbooks = this.getWordbooks();
    return wordbooks.find(wb => wb.id === id) || null;
  }

  createWordbook(title, description = '', color = '#3B82F6', words = []) {
    const wordbooks = this.getWordbooks();
    const newWordbook = {
      id: 'wb_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 4),
      title: title.trim(),
      description: description.trim(),
      color: color || '#3B82F6',
      createdAt: new Date().toISOString(),
      words: words || []
    };
    wordbooks.unshift(newWordbook);
    this.saveWordbooks(wordbooks);
    return newWordbook;
  }

  updateWordbook(id, updates) {
    const wordbooks = this.getWordbooks();
    const index = wordbooks.findIndex(wb => wb.id === id);
    if (index !== -1) {
      wordbooks[index] = { ...wordbooks[index], ...updates };
      this.saveWordbooks(wordbooks);
      return wordbooks[index];
    }
    return null;
  }

  deleteWordbook(id) {
    const wordbooks = this.getWordbooks().filter(wb => wb.id !== id);
    this.saveWordbooks(wordbooks);
  }

  addWordToWordbook(wordbookId, wordData) {
    const wordbooks = this.getWordbooks();
    const wb = wordbooks.find(w => w.id === wordbookId);
    if (!wb) return null;

    const newWord = {
      id: 'w_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 4),
      word: wordData.word.trim(),
      phonetic: wordData.phonetic ? wordData.phonetic.trim() : '',
      pos: wordData.pos ? wordData.pos.trim() : 'n.',
      meaning: wordData.meaning.trim(),
      example: wordData.example ? wordData.example.trim() : '',
      exampleKo: wordData.exampleKo ? wordData.exampleKo.trim() : '',
      synonyms: wordData.synonyms || [],
      antonyms: wordData.antonyms || [],
      createdAt: new Date().toISOString()
    };

    wb.words.push(newWord);
    this.saveWordbooks(wordbooks);
    return newWord;
  }

  addMultipleWordsToWordbook(wordbookId, wordsList) {
    const wordbooks = this.getWordbooks();
    const wb = wordbooks.find(w => w.id === wordbookId);
    if (!wb) return 0;

    const addedWords = wordsList.map(item => ({
      id: 'w_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 4),
      word: item.word.trim(),
      phonetic: item.phonetic ? item.phonetic.trim() : '',
      pos: item.pos ? item.pos.trim() : 'n.',
      meaning: item.meaning.trim(),
      example: item.example ? item.example.trim() : '',
      exampleKo: item.exampleKo ? item.exampleKo.trim() : '',
      synonyms: item.synonyms || [],
      antonyms: item.antonyms || [],
      createdAt: new Date().toISOString()
    }));

    wb.words.push(...addedWords);
    this.saveWordbooks(wordbooks);
    return addedWords.length;
  }

  removeWordFromWordbook(wordbookId, wordId) {
    const wordbooks = this.getWordbooks();
    const wb = wordbooks.find(w => w.id === wordbookId);
    if (!wb) return false;

    wb.words = wb.words.filter(w => w.id !== wordId);
    this.saveWordbooks(wordbooks);
    return true;
  }

  // --- 북마크 (즐겨찾기 / 별표) ---
  getBookmarks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKMARKS) || '[]');
    } catch {
      return [];
    }
  }

  saveBookmarks(bookmarks) {
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
  }

  isBookmarked(wordId) {
    const bookmarks = this.getBookmarks();
    return bookmarks.some(b => b.id === wordId);
  }

  toggleBookmark(wordObj) {
    let bookmarks = this.getBookmarks();
    const exists = bookmarks.some(b => b.id === wordObj.id);
    if (exists) {
      bookmarks = bookmarks.filter(b => b.id !== wordObj.id);
    } else {
      bookmarks.push({ ...wordObj, bookmarkedAt: new Date().toISOString() });
    }
    this.saveBookmarks(bookmarks);
    return !exists;
  }

  // --- 오답 노트 ---
  getWrongAnswers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.WRONG_ANSWERS) || '[]');
    } catch {
      return [];
    }
  }

  saveWrongAnswers(wrongs) {
    localStorage.setItem(STORAGE_KEYS.WRONG_ANSWERS, JSON.stringify(wrongs));
  }

  addWrongAnswer(wordObj, userWrongChoice = '') {
    const wrongs = this.getWrongAnswers();
    const existingIndex = wrongs.findIndex(w => w.word.toLowerCase() === wordObj.word.toLowerCase());
    if (existingIndex !== -1) {
      wrongs[existingIndex].wrongCount = (wrongs[existingIndex].wrongCount || 1) + 1;
      wrongs[existingIndex].lastWrongAt = new Date().toISOString();
      wrongs[existingIndex].lastUserChoice = userWrongChoice;
    } else {
      wrongs.push({
        ...wordObj,
        wrongCount: 1,
        lastWrongAt: new Date().toISOString(),
        lastUserChoice: userWrongChoice
      });
    }
    this.saveWrongAnswers(wrongs);
  }

  removeWrongAnswer(wordId) {
    const wrongs = this.getWrongAnswers().filter(w => w.id !== wordId);
    this.saveWrongAnswers(wrongs);
  }

  clearWrongAnswers() {
    this.saveWrongAnswers([]);
  }

  // --- 학습 스트릭 & 통계 ---
  getStreakData() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.STREAK) || '{"currentStreak": 1, "lastStudyDate": "", "totalStudiedWords": 0}');
    } catch {
      return { currentStreak: 1, lastStudyDate: '', totalStudiedWords: 0 };
    }
  }

  checkAndUpdateStreak() {
    const streak = this.getStreakData();
    const today = new Date().toISOString().slice(0, 10);
    if (!streak.lastStudyDate) {
      streak.lastStudyDate = today;
      streak.currentStreak = 1;
    }
    localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(streak));
  }

  recordStudySession(studiedWordCount) {
    const streak = this.getStreakData();
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

    if (streak.lastStudyDate === yesterday) {
      streak.currentStreak += 1;
    } else if (streak.lastStudyDate !== today) {
      streak.currentStreak = 1;
    }
    streak.lastStudyDate = today;
    streak.totalStudiedWords = (streak.totalStudiedWords || 0) + studiedWordCount;
    localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(streak));
  }

  // --- 앱 설정 ---
  getSettings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '{}');
    } catch {
      return { theme: 'light', ttsSpeed: 0.9, ttsAccent: 'en-US' };
    }
  }

  saveSettings(settings) {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }

  // --- 랜덤 100 단어 상태 저장/복원 ---
  getRandomState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.RANDOM_STATE) || 'null');
    } catch {
      return null;
    }
  }

  setRandomState(state) {
    localStorage.setItem(STORAGE_KEYS.RANDOM_STATE, JSON.stringify(state));
  }
}

export const storage = new StorageService();
