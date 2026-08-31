// VocaQuest - 2022 개정 YBM 고등 영어 단어 암기 학습 메인 어플리케이션
import { YBM_CURRICULUM_DATA, getAllCurriculumWords } from './data/ybmCurriculum.js';
import { storage } from './services/storage.js';
import { tts } from './services/tts.js';
import { dictionary } from './services/dictionary.js';
import { sharing } from './services/sharing.js';
import { QuizEngine } from './services/quizEngine.js';

class App {
  constructor() {
    this.currentTab = 'textbook';
    this.selectedTextbookId = 'ybm_common_1';
    this.selectedUnitNumber = 1;
    this.textbookSearchQuery = '';
    this.textbookPosFilter = 'ALL';

    this.selectedWordbookId = null;
    this.activeStudySession = null;
    this.activeStudyMode = null; // 'flashcard', 'multipleChoice', 'spelling', 'cloze'
    this.activeStudySource = { type: 'textbook', tbId: 'ybm_common_1', unitNum: 1 };

    this.init();
  }

  init() {
    this.applyTheme();
    this.bindNavigation();
    this.bindGlobalEvents();
    this.checkShareLink();
    this.render();
  }

  // 테마 적용 (다크 / 라이트 모드)
  applyTheme() {
    const settings = storage.getSettings();
    if (settings.theme === 'dark' || (!settings.theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  toggleTheme() {
    const settings = storage.getSettings();
    const isDark = document.documentElement.classList.toggle('dark');
    settings.theme = isDark ? 'dark' : 'light';
    storage.saveSettings(settings);
    this.showToast(isDark ? '다크 모드가 적용되었습니다.' : '라이트 모드가 적용되었습니다.');
  }

  // 내비게이션 탭 전환 바인딩
  bindNavigation() {
    document.querySelectorAll('[data-nav-tab]').forEach(el => {
      el.addEventListener('click', (e) => {
        const tab = el.getAttribute('data-nav-tab');
        this.switchTab(tab);
      });
    });
  }

  switchTab(tabName) {
    this.currentTab = tabName;
    
    // 네비게이션 활성화 UI 업데이트
    document.querySelectorAll('[data-nav-tab]').forEach(el => {
      const isCurrent = el.getAttribute('data-nav-tab') === tabName;
      if (isCurrent) {
        el.classList.add('text-blue-600', 'dark:text-blue-400', 'font-bold');
        el.classList.remove('text-slate-500', 'dark:text-slate-400');
      } else {
        el.classList.remove('text-blue-600', 'dark:text-blue-400', 'font-bold');
        el.classList.add('text-slate-500', 'dark:text-slate-400');
      }
    });

    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // 공유 링크 감지 및 자동 가져오기
  checkShareLink() {
    if (window.location.hash && window.location.hash.includes('share=')) {
      const sharedWordbook = sharing.decodeShareLink(window.location.hash);
      if (sharedWordbook && sharedWordbook.words && sharedWordbook.words.length > 0) {
        setTimeout(() => {
          this.showImportSharedModal(sharedWordbook);
        }, 500);
      }
    }
  }

  showImportSharedModal(sharedData) {
    const modalContainer = document.getElementById('modal-container');
    modalContainer.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 dark:border-slate-700">
          <div class="w-14 h-14 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-5 mx-auto">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l3-3m-3 3L9 8m-5 5h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293h3.172a1 1 0 00.707-.293l2.414-2.414a1 1 0 01.707-.293H20"></path></svg>
          </div>
          <h3 class="text-xl font-bold text-center text-slate-800 dark:text-white mb-2">공유받은 단어장을 등록할까요?</h3>
          <p class="text-center text-sm text-slate-500 dark:text-slate-400 mb-6">
            친구로부터 <strong class="text-blue-600 dark:text-blue-400">"${sharedData.title}"</strong> (${sharedData.words.length}개 단어) 단어장을 전달받았습니다.
          </p>
          <div class="max-h-48 overflow-y-auto bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-3 mb-6 space-y-2 border border-slate-100 dark:border-slate-800">
            ${sharedData.words.slice(0, 5).map(w => `
              <div class="flex justify-between items-center text-xs text-slate-700 dark:text-slate-300">
                <span class="font-bold">${w.word}</span>
                <span class="text-slate-500">${w.meaning}</span>
              </div>
            `).join('')}
            ${sharedData.words.length > 5 ? `<div class="text-center text-xs text-slate-400">... 외 ${sharedData.words.length - 5}개 단어</div>` : ''}
          </div>
          <div class="flex gap-3">
            <button id="btn-cancel-shared" class="flex-1 py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition">취소</button>
            <button id="btn-confirm-shared" class="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg shadow-blue-500/25 transition">내 단어장에 저장</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-cancel-shared').onclick = () => {
      modalContainer.innerHTML = '';
      window.location.hash = '';
    };

    document.getElementById('btn-confirm-shared').onclick = () => {
      storage.createWordbook(sharedData.title, sharedData.description, sharedData.color, sharedData.words);
      modalContainer.innerHTML = '';
      window.location.hash = '';
      this.showToast('공유 단어장이 성공적으로 저장되었습니다!');
      this.switchTab('my-wordbooks');
    };
  }

  // 글로벌 이벤트
  bindGlobalEvents() {
    // 테마 토글 버튼
    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => this.toggleTheme());
    }

    // 헤더 빠른 사전 검색 인풋
    const headerSearch = document.getElementById('header-dict-search');
    if (headerSearch) {
      headerSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          const query = headerSearch.value.trim();
          if (query) {
            this.switchTab('dictionary');
            setTimeout(() => {
              const dictInput = document.getElementById('dict-search-input');
              if (dictInput) {
                dictInput.value = query;
                this.performDictionarySearch(query);
              }
            }, 100);
          }
        }
      });
    }
  }

  // 토스트 알림 표시
  showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `px-5 py-3 rounded-2xl shadow-xl text-sm font-semibold flex items-center gap-2 transform transition-all duration-300 translate-y-2 opacity-0 text-white ${
      type === 'error' ? 'bg-rose-500' : 'bg-slate-800 dark:bg-slate-700'
    }`;
    toast.innerHTML = `
      <svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.classList.remove('translate-y-2', 'opacity-0');
    }, 10);

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  // 메인 렌더링 라우터
  render() {
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    switch (this.currentTab) {
      case 'textbook':
        this.renderTextbookTab(mainContent);
        break;
      case 'my-wordbooks':
        this.renderMyWordbooksTab(mainContent);
        break;
      case 'study':
        this.renderStudyTab(mainContent);
        break;
      case 'wrong-answers':
        this.renderWrongAnswersTab(mainContent);
        break;
      case 'dictionary':
        this.renderDictionaryTab(mainContent);
        break;
      case 'settings':
        this.renderSettingsTab(mainContent);
        break;
      default:
        this.renderTextbookTab(mainContent);
    }
  }

  // =========================================================================
  // 1. 교과서 단원별 단어장 탭 (Textbook Tab)
  // =========================================================================
  renderTextbookTab(container) {
    const currentTextbook = YBM_CURRICULUM_DATA.textbooks.find(tb => tb.id === this.selectedTextbookId) || YBM_CURRICULUM_DATA.textbooks[0];
    const currentUnit = currentTextbook.units.find(u => u.unitNumber === this.selectedUnitNumber) || currentTextbook.units[0];

    // 필터링된 단어 목록
    let words = currentUnit ? [...currentUnit.words] : [];
    if (this.textbookSearchQuery) {
      const q = this.textbookSearchQuery.toLowerCase();
      words = words.filter(w => w.word.toLowerCase().includes(q) || w.meaning.includes(q));
    }
    if (this.textbookPosFilter !== 'ALL') {
      words = words.filter(w => w.pos.includes(this.textbookPosFilter));
    }

    container.innerHTML = `
      <div class="space-y-6">
        <!-- 상단 헤더 & 교과서 선택 -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold mb-2">
              <span>2022 개정 교육과정 고등 영어</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">${currentTextbook.title}</h1>
            <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">${currentTextbook.author} | ${currentTextbook.grade}</p>
          </div>
          
          <!-- 교과서 변경 드롭다운 -->
          <div class="flex items-center gap-2">
            <select id="select-textbook" class="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-sm font-semibold rounded-2xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none">
              ${YBM_CURRICULUM_DATA.textbooks.map(tb => `
                <option value="${tb.id}" ${tb.id === currentTextbook.id ? 'selected' : ''}>${tb.title}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <!-- 단원(Lesson) 선택 바 -->
        <div class="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          ${currentTextbook.units.map(u => `
            <button data-unit-num="${u.unitNumber}" class="unit-tab-btn flex-shrink-0 px-5 py-3 rounded-2xl text-sm font-bold transition-all ${
              u.unitNumber === this.selectedUnitNumber 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30' 
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
            }">
              <span>Lesson ${u.unitNumber}</span>
            </button>
          `).join('')}
        </div>

        <!-- 단원 테마 정보 & 학습 시작 CTA 배너 -->
        <div class="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-500/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span class="text-xs uppercase tracking-wider font-bold text-blue-200">Current Unit</span>
            <h2 class="text-xl font-bold mt-1">${currentUnit.title}</h2>
            <p class="text-sm text-blue-100 mt-1">${currentUnit.theme} (총 ${currentUnit.words.length}개 핵심 어휘)</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button id="btn-start-unit-flashcard" class="px-5 py-2.5 bg-white text-blue-600 hover:bg-blue-50 rounded-2xl font-bold text-sm shadow-md transition flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
              <span>플래시카드 암기</span>
            </button>
            <button id="btn-start-unit-quiz" class="px-5 py-2.5 bg-blue-500/40 hover:bg-blue-500/60 border border-white/30 text-white rounded-2xl font-bold text-sm transition flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <span>단원 퀴즈 풀기</span>
            </button>
          </div>
        </div>

        <!-- 단어 검색 및 품사 필터 바 -->
        <div class="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
          <div class="relative w-full sm:w-72">
            <input id="input-textbook-search" type="text" value="${this.textbookSearchQuery}" placeholder="단어 또는 뜻 검색..." class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-4 py-2 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500">
            <svg class="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <div class="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
            ${['ALL', 'v.', 'n.', 'a.', 'ad.'].map(pos => `
              <button data-pos-filter="${pos}" class="pos-filter-btn px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                this.textbookPosFilter === pos
                  ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }">${pos === 'ALL' ? '전체 품사' : pos}</button>
            `).join('')}
          </div>
        </div>

        <!-- 단어 카드 그리드 목록 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${words.length > 0 ? words.map(w => this.renderWordCardHTML(w)).join('') : `
            <div class="col-span-full py-16 text-center text-slate-400 dark:text-slate-500">
              <svg class="w-12 h-12 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <p class="font-semibold">검색 조건에 맞는 단어가 없습니다.</p>
            </div>
          `}
        </div>
      </div>
    `;

    // 이벤트 리스너 바인딩
    document.getElementById('select-textbook').onchange = (e) => {
      this.selectedTextbookId = e.target.value;
      this.selectedUnitNumber = 1;
      this.render();
    };

    document.querySelectorAll('.unit-tab-btn').forEach(btn => {
      btn.onclick = () => {
        this.selectedUnitNumber = parseInt(btn.getAttribute('data-unit-num'));
        this.render();
      };
    });

    const searchInput = document.getElementById('input-textbook-search');
    searchInput.oninput = (e) => {
      this.textbookSearchQuery = e.target.value;
      this.renderTextbookTab(container);
    };

    document.querySelectorAll('.pos-filter-btn').forEach(btn => {
      btn.onclick = () => {
        this.textbookPosFilter = btn.getAttribute('data-pos-filter');
        this.renderTextbookTab(container);
      };
    });

    document.getElementById('btn-start-unit-flashcard').onclick = () => {
      this.startStudySession('flashcard', { type: 'textbook', tbId: this.selectedTextbookId, unitNum: this.selectedUnitNumber });
    };

    document.getElementById('btn-start-unit-quiz').onclick = () => {
      this.startStudySession('multipleChoice', { type: 'textbook', tbId: this.selectedTextbookId, unitNum: this.selectedUnitNumber });
    };

    this.bindWordCardActions(container);
  }

  // 단어 카드 개별 HTML 생성
  renderWordCardHTML(w) {
    const isBookmarked = storage.isBookmarked(w.id);
    return `
      <div class="word-card bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-100 dark:border-slate-700/80 custom-shadow custom-shadow-hover transition-all relative flex flex-col justify-between" data-word-id="${w.id}">
        <div>
          <div class="flex items-start justify-between gap-2 mb-2">
            <div class="flex items-baseline gap-2 flex-wrap">
              <h3 class="text-xl font-extrabold text-slate-800 dark:text-white tracking-tight">${w.word}</h3>
              <span class="text-xs font-mono text-slate-400 dark:text-slate-500">${w.phonetic || ''}</span>
              <span class="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 font-bold text-xs">${w.pos || 'n.'}</span>
            </div>
            
            <div class="flex items-center gap-1">
              <!-- 발음 듣기 TTS 버튼 -->
              <button class="btn-card-tts p-2 rounded-xl text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-700 transition" data-word="${w.word}" title="발음 듣기">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>
              </button>
              <!-- 북마크 즐겨찾기 버튼 -->
              <button class="btn-card-bookmark p-2 rounded-xl ${isBookmarked ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30' : 'text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-slate-700'} transition" data-word-id="${w.id}" title="북마크">
                <svg class="w-5 h-5 ${isBookmarked ? 'fill-amber-500' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>
              </button>
            </div>
          </div>

          <!-- 한국어 뜻 -->
          <div class="text-base font-bold text-slate-700 dark:text-slate-200 mb-3">
            ${w.meaning}
          </div>

          <!-- 교과서 예문 -->
          ${w.example ? `
            <div class="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-3.5 border border-slate-100 dark:border-slate-800/80 mb-3 text-xs">
              <p class="font-medium text-slate-700 dark:text-slate-300 leading-relaxed">${w.example}</p>
              ${w.exampleKo ? `<p class="text-slate-400 dark:text-slate-500 mt-1 leading-relaxed">${w.exampleKo}</p>` : ''}
            </div>
          ` : ''}

          <!-- 유의어 태그 -->
          ${w.synonyms && w.synonyms.length > 0 ? `
            <div class="flex items-center gap-1.5 flex-wrap mb-2 text-xs">
              <span class="text-slate-400 text-[10px] font-bold uppercase">Synonyms:</span>
              ${w.synonyms.slice(0, 3).map(s => `<span class="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md">${s}</span>`).join('')}
            </div>
          ` : ''}
        </div>

        <!-- 하단 액션 버튼 (사전 검색, 단어장에 담기) -->
        <div class="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
          <button class="btn-card-dict text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1" data-word="${w.word}">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
            <span>상세 사전 보기</span>
          </button>
          
          <button class="btn-card-add-to-wb text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white font-semibold flex items-center gap-1" data-word='${JSON.stringify(w).replace(/'/g, "&apos;")}'>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
            <span>내 단어장에 담기</span>
          </button>
        </div>
      </div>
    `;
  }

  // 카드 이벤트 바인딩 (TTS, 북마크, 사전, 단어장 추가)
  bindWordCardActions(container) {
    // TTS 발음 듣기
    container.querySelectorAll('.btn-card-tts').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const word = btn.getAttribute('data-word');
        tts.speak(word);
      };
    });

    // 북마크 토글
    container.querySelectorAll('.btn-card-bookmark').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const wordId = btn.getAttribute('data-word-id');
        const allWords = getAllCurriculumWords();
        const wordObj = allWords.find(w => w.id === wordId) || storage.getWordbooks().flatMap(wb => wb.words).find(w => w.id === wordId);
        if (wordObj) {
          const isNowBookmarked = storage.toggleBookmark(wordObj);
          btn.classList.toggle('text-amber-500', isNowBookmarked);
          btn.classList.toggle('text-slate-400', !isNowBookmarked);
          const svg = btn.querySelector('svg');
          if (svg) svg.classList.toggle('fill-amber-500', isNowBookmarked);
          this.showToast(isNowBookmarked ? '즐겨찾기에 추가되었습니다.' : '즐겨찾기에서 제거되었습니다.');
        }
      };
    });

    // 사전 검색 모달
    container.querySelectorAll('.btn-card-dict').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const word = btn.getAttribute('data-word');
        this.openDictionaryModal(word);
      };
    });

    // 내 단어장에 담기
    container.querySelectorAll('.btn-card-add-to-wb').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        try {
          const wordObj = JSON.parse(btn.getAttribute('data-word').replace(/&apos;/g, "'"));
          this.showSelectWordbookModal(wordObj);
        } catch (err) {
          console.error(err);
        }
      };
    });
  }

  // =========================================================================
  // 2. 나만의 단어장 탭 (Custom Wordbooks Tab)
  // =========================================================================
  renderMyWordbooksTab(container) {
    const wordbooks = storage.getWordbooks();

    // 특정 단어장 상세 보기 화면인 경우
    if (this.selectedWordbookId) {
      const wb = storage.getWordbookById(this.selectedWordbookId);
      if (wb) {
        this.renderWordbookDetailView(container, wb);
        return;
      }
      this.selectedWordbookId = null;
    }

    container.innerHTML = `
      <div class="space-y-6">
        <!-- 상단 헤더 & 단어장 만들기 버튼 -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">나만의 단어장</h1>
            <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">내가 직접 단어를 추가하거나 친구와 단어장을 공유하세요.</p>
          </div>
          
          <div class="flex flex-wrap gap-2">
            <button id="btn-create-wordbook" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-blue-500/25 transition flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
              <span>새 단어장 만들기</span>
            </button>
          </div>
        </div>

        <!-- 단어장 카드 목록 -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${wordbooks.map(wb => `
            <div class="wordbook-card bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700/80 custom-shadow custom-shadow-hover transition cursor-pointer flex flex-col justify-between" data-wb-id="${wb.id}">
              <div>
                <div class="flex items-center justify-between mb-3">
                  <div class="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-bold text-lg" style="background-color: ${wb.color || '#3B82F6'}">
                    ${wb.title.charAt(0)}
                  </div>
                  <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full text-xs font-bold">
                    ${wb.words.length}개 단어
                  </span>
                </div>
                <h3 class="text-lg font-bold text-slate-800 dark:text-white mb-1.5">${wb.title}</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">${wb.description || '설명이 없습니다.'}</p>
              </div>

              <div class="pt-4 mt-5 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs">
                <span class="text-slate-400">${new Date(wb.createdAt).toLocaleDateString()} 생성</span>
                <span class="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1">
                  <span>단어장 열기</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </div>
            </div>
          `).join('')}

          <!-- 단어장 추가 카드 (Placeholder) -->
          <div id="btn-create-wordbook-card" class="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-3xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-slate-800/50 transition min-h-[190px]">
            <div class="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
            </div>
            <h4 class="font-bold text-slate-700 dark:text-slate-200 text-sm">새 단어장 추가</h4>
            <p class="text-xs text-slate-400 mt-1">원하는 테마별 단어장을 만드세요</p>
          </div>
        </div>
      </div>
    `;

    // 이벤트 리스너
    document.getElementById('btn-create-wordbook').onclick = () => this.showCreateWordbookModal();
    document.getElementById('btn-create-wordbook-card').onclick = () => this.showCreateWordbookModal();

    container.querySelectorAll('.wordbook-card').forEach(card => {
      card.onclick = () => {
        this.selectedWordbookId = card.getAttribute('data-wb-id');
        this.render();
      };
    });
  }

  // 단어장 상세 보기 화면 (단어 추가, 일괄 붙여넣기, 공유, 퀴즈 시작)
  renderWordbookDetailView(container, wb) {
    container.innerHTML = `
      <div class="space-y-6">
        <!-- 상단 뒤로가기 및 단어장 헤더 -->
        <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <button id="btn-back-wordbooks" class="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white flex items-center gap-1.5 mb-4">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
            <span>전체 단어장 목록으로</span>
          </button>

          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-extrabold text-2xl shadow-md" style="background-color: ${wb.color || '#3B82F6'}">
                ${wb.title.charAt(0)}
              </div>
              <div>
                <h1 class="text-2xl font-extrabold text-slate-800 dark:text-white">${wb.title}</h1>
                <p class="text-sm text-slate-500 dark:text-slate-400 mt-0.5">${wb.description || '설명이 없습니다.'} (총 ${wb.words.length}개 단어)</p>
              </div>
            </div>

            <!-- 상단 작업 버튼들 -->
            <div class="flex flex-wrap items-center gap-2">
              <button id="btn-share-wb" class="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-2xl font-bold text-xs transition flex items-center gap-1.5">
                <svg class="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
                <span>단어장 공유 (QR/링크)</span>
              </button>

              <button id="btn-bulk-import-wb" class="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-2xl font-bold text-xs transition flex items-center gap-1.5">
                <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                <span>텍스트 일괄 추가</span>
              </button>

              <button id="btn-add-single-word" class="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-xs shadow-md shadow-blue-500/20 transition flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                <span>단어 직접 추가</span>
              </button>

              <button id="btn-delete-wb" class="p-2.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-2xl hover:bg-rose-50 dark:hover:bg-rose-900/20 transition" title="단어장 삭제">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- 학습 시작 CTA -->
        ${wb.words.length > 0 ? `
          <div class="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-500/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 class="text-xl font-bold">이 단어장으로 학습을 시작하세요!</h3>
              <p class="text-sm text-blue-100 mt-1">플래시카드 간격반복 또는 4지선다 퀴즈로 완벽하게 암기하세요.</p>
            </div>
            <div class="flex gap-2">
              <button id="btn-study-wb-flashcard" class="px-5 py-2.5 bg-white text-blue-600 hover:bg-blue-50 rounded-2xl font-bold text-sm shadow transition flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                <span>플래시카드</span>
              </button>
              <button id="btn-study-wb-quiz" class="px-5 py-2.5 bg-blue-500/40 hover:bg-blue-500/60 border border-white/30 text-white rounded-2xl font-bold text-sm transition flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span>퀴즈 풀기</span>
              </button>
            </div>
          </div>
        ` : ''}

        <!-- 단어 목록 그리드 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${wb.words.length > 0 ? wb.words.map(w => `
            <div class="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-100 dark:border-slate-700/80 custom-shadow flex flex-col justify-between">
              <div>
                <div class="flex items-start justify-between gap-2 mb-2">
                  <div class="flex items-baseline gap-2 flex-wrap">
                    <h3 class="text-xl font-extrabold text-slate-800 dark:text-white">${w.word}</h3>
                    <span class="text-xs font-mono text-slate-400">${w.phonetic || ''}</span>
                    <span class="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 font-bold text-xs">${w.pos || 'n.'}</span>
                  </div>
                  <div class="flex items-center gap-1">
                    <button class="btn-card-tts p-2 text-slate-400 hover:text-blue-600 rounded-xl transition" data-word="${w.word}">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>
                    </button>
                    <button class="btn-delete-wb-word p-2 text-slate-300 hover:text-rose-500 rounded-xl transition" data-word-id="${w.id}" title="단어 삭제">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                  </div>
                </div>
                <div class="text-base font-bold text-slate-700 dark:text-slate-200 mb-2">${w.meaning}</div>
                ${w.example ? `
                  <div class="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-3 border border-slate-100 dark:border-slate-800 text-xs">
                    <p class="font-medium text-slate-700 dark:text-slate-300">${w.example}</p>
                    ${w.exampleKo ? `<p class="text-slate-400 mt-0.5">${w.exampleKo}</p>` : ''}
                  </div>
                ` : ''}
              </div>
            </div>
          `).join('') : `
            <div class="col-span-full py-16 text-center text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
              <svg class="w-12 h-12 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
              <p class="font-bold text-slate-700 dark:text-slate-300">단어장이 비어 있습니다.</p>
              <p class="text-xs text-slate-400 mt-1">상단의 [단어 직접 추가] 또는 [텍스트 일괄 추가]로 영단어를 등록하세요.</p>
            </div>
          `}
        </div>
      </div>
    `;

    // 이벤트 리스너
    document.getElementById('btn-back-wordbooks').onclick = () => {
      this.selectedWordbookId = null;
      this.render();
    };

    document.getElementById('btn-share-wb').onclick = () => this.showShareModal(wb);
    document.getElementById('btn-bulk-import-wb').onclick = () => this.showBulkImportModal(wb.id);
    document.getElementById('btn-add-single-word').onclick = () => this.showAddWordModal(wb.id);
    document.getElementById('btn-delete-wb').onclick = () => {
      if (confirm(`"${wb.title}" 단어장을 삭제하시겠습니까?`)) {
        storage.deleteWordbook(wb.id);
        this.selectedWordbookId = null;
        this.showToast('단어장이 삭제되었습니다.');
        this.render();
      }
    };

    if (document.getElementById('btn-study-wb-flashcard')) {
      document.getElementById('btn-study-wb-flashcard').onclick = () => {
        this.startStudySession('flashcard', { type: 'customWordbook', wbId: wb.id });
      };
      document.getElementById('btn-study-wb-quiz').onclick = () => {
        this.startStudySession('multipleChoice', { type: 'customWordbook', wbId: wb.id });
      };
    }

    container.querySelectorAll('.btn-card-tts').forEach(btn => {
      btn.onclick = () => tts.speak(btn.getAttribute('data-word'));
    });

    container.querySelectorAll('.btn-delete-wb-word').forEach(btn => {
      btn.onclick = () => {
        const wordId = btn.getAttribute('data-word-id');
        storage.removeWordFromWordbook(wb.id, wordId);
        this.showToast('단어가 삭제되었습니다.');
        this.render();
      };
    });
  }

  // =========================================================================
  // 모달 함수들 (단어장 만들기, 단어 추가, 텍스트 일괄 붙여넣기, 공유, 사전 모달)
  // =========================================================================

  // 단어장 생성 모달
  showCreateWordbookModal() {
    const modal = document.getElementById('modal-container');
    modal.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 dark:border-slate-700">
          <div class="flex items-center justify-between mb-5">
            <h3 class="text-xl font-bold text-slate-800 dark:text-white">새 단어장 만들기</h3>
            <button id="modal-close-btn" class="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
          
          <form id="form-create-wordbook" class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">단어장 이름 *</label>
              <input id="input-wb-title" type="text" required placeholder="예: 2학기 중간고사 고난도 어휘" class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500">
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">설명 (선택)</label>
              <input id="input-wb-desc" type="text" placeholder="단어장에 대한 간단한 설명" class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500">
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">테마 색상</label>
              <div class="flex items-center gap-3">
                ${['#3B82F6', '#10B981', '#8B5CF6', '#EC4899', '#F59E0B', '#6366F1'].map((c, i) => `
                  <label class="cursor-pointer">
                    <input type="radio" name="wb-color" value="${c}" ${i === 0 ? 'checked' : ''} class="hidden peer">
                    <div class="w-8 h-8 rounded-full peer-checked:ring-4 peer-checked:ring-offset-2 peer-checked:ring-blue-400 transition" style="background-color: ${c}"></div>
                  </label>
                `).join('')}
              </div>
            </div>

            <div class="pt-4 flex gap-3">
              <button type="button" id="modal-cancel-btn" class="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition">취소</button>
              <button type="submit" class="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 transition">생성하기</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const closeModal = () => modal.innerHTML = '';
    document.getElementById('modal-close-btn').onclick = closeModal;
    document.getElementById('modal-cancel-btn').onclick = closeModal;

    document.getElementById('form-create-wordbook').onsubmit = (e) => {
      e.preventDefault();
      const title = document.getElementById('input-wb-title').value;
      const desc = document.getElementById('input-wb-desc').value;
      const color = document.querySelector('input[name="wb-color"]:checked')?.value || '#3B82F6';
      
      const newWb = storage.createWordbook(title, desc, color);
      closeModal();
      this.selectedWordbookId = newWb.id;
      this.showToast('새 단어장이 생성되었습니다.');
      this.render();
    };
  }

  // 텍스트 일괄 붙여넣기 모달
  showBulkImportModal(wordbookId) {
    const modal = document.getElementById('modal-container');
    modal.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-slate-100 dark:border-slate-700">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-bold text-slate-800 dark:text-white">텍스트 대량 단어 붙여넣기</h3>
            <button id="modal-close-btn" class="p-2 text-slate-400 hover:text-slate-600 rounded-xl">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <div class="bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs p-3.5 rounded-2xl mb-4 leading-relaxed">
            💡 <strong>지원 형식 예시 (한 줄에 하나씩 입력):</strong><br/>
            • <code>apple - 사과</code> 또는 <code>banana : 바나나</code><br/>
            • <code>adapt - 적응하다 - It takes time to adapt.</code><br/>
            • 엑셀/한글/메모장에서 복사한 <code>단어 &lt;Tab&gt; 뜻</code> 도 자동 지원됩니다.
          </div>

          <textarea id="bulk-input-text" rows="8" placeholder="단어와 뜻을 붙여넣으세요..." class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-sm font-mono text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"></textarea>

          <div class="pt-4 flex gap-3">
            <button type="button" id="modal-cancel-btn" class="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-sm hover:bg-slate-100 transition">취소</button>
            <button id="btn-submit-bulk" class="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 transition">단어 일괄 등록</button>
          </div>
        </div>
      </div>
    `;

    const closeModal = () => modal.innerHTML = '';
    document.getElementById('modal-close-btn').onclick = closeModal;
    document.getElementById('modal-cancel-btn').onclick = closeModal;

    document.getElementById('btn-submit-bulk').onclick = () => {
      const text = document.getElementById('bulk-input-text').value;
      const parsedWords = sharing.parseBulkText(text);
      if (parsedWords.length === 0) {
        alert('인식 가능한 단어가 없습니다. 형식을 확인해 주세요.');
        return;
      }
      const count = storage.addMultipleWordsToWordbook(wordbookId, parsedWords);
      closeModal();
      this.showToast(`${count}개의 단어가 성공적으로 등록되었습니다!`);
      this.render();
    };
  }

  // 단어 직접 추가 모달
  showAddWordModal(wordbookId) {
    const modal = document.getElementById('modal-container');
    modal.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 dark:border-slate-700">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-bold text-slate-800 dark:text-white">단어 직접 추가</h3>
            <button id="modal-close-btn" class="p-2 text-slate-400 hover:text-slate-600 rounded-xl">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <form id="form-add-word" class="space-y-3.5">
            <div class="grid grid-cols-3 gap-3">
              <div class="col-span-2">
                <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">영단어 *</label>
                <input id="input-word" type="text" required placeholder="예: innovate" class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500">
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">품사</label>
                <select id="input-pos" class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="v.">동사 (v.)</option>
                  <option value="n.">명사 (n.)</option>
                  <option value="a.">형용사 (a.)</option>
                  <option value="ad.">부사 (ad.)</option>
                  <option value="prep.">전치사</option>
                  <option value="conj.">접속사</option>
                  <option value="idiom">숙어</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">한글 뜻 *</label>
              <input id="input-meaning" type="text" required placeholder="예: 혁신하다, 쇄신하다" class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500">
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">영어 예문 (선택)</label>
              <input id="input-example" type="text" placeholder="예: We need to innovate our teaching methods." class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500">
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">예문 한글 해석 (선택)</label>
              <input id="input-example-ko" type="text" placeholder="예: 우리는 교수법을 혁신할 필요가 있다." class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500">
            </div>

            <div class="pt-4 flex gap-3">
              <button type="button" id="modal-cancel-btn" class="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-sm hover:bg-slate-100 transition">취소</button>
              <button type="submit" class="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 transition">단어 저장</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const closeModal = () => modal.innerHTML = '';
    document.getElementById('modal-close-btn').onclick = closeModal;
    document.getElementById('modal-cancel-btn').onclick = closeModal;

    document.getElementById('form-add-word').onsubmit = (e) => {
      e.preventDefault();
      const word = document.getElementById('input-word').value;
      const pos = document.getElementById('input-pos').value;
      const meaning = document.getElementById('input-meaning').value;
      const example = document.getElementById('input-example').value;
      const exampleKo = document.getElementById('input-example-ko').value;

      storage.addWordToWordbook(wordbookId, { word, pos, meaning, example, exampleKo });
      closeModal();
      this.showToast(`"${word}" 단어가 추가되었습니다.`);
      this.render();
    };
  }

  // 단어장 공유 모달 (QR 코드, 공유 링크, CSV/JSON 다운로드)
  showShareModal(wb) {
    const shareLink = sharing.generateShareLink(wb);
    const modal = document.getElementById('modal-container');

    modal.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 dark:border-slate-700 text-center">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-bold text-slate-800 dark:text-white">단어장 공유하기</h3>
            <button id="modal-close-btn" class="p-2 text-slate-400 hover:text-slate-600 rounded-xl">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <p class="text-xs text-slate-500 dark:text-slate-400 mb-5">
            QR 코드를 스캔하거나 공유 링크를 복사하여 친구에게 단어장을 바로 보내세요.
          </p>

          <!-- QR 코드 캔버스 렌더링 -->
          <div class="bg-slate-50 dark:bg-slate-900 p-4 rounded-3xl inline-block border border-slate-100 dark:border-slate-700 mb-5">
            <canvas id="qr-canvas" class="mx-auto rounded-2xl"></canvas>
          </div>

          <!-- 공유 링크 복사 인풋 -->
          <div class="flex items-center gap-2 mb-4">
            <input id="share-link-input" type="text" readonly value="${shareLink}" class="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300 outline-none">
            <button id="btn-copy-share-link" class="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md transition flex-shrink-0">
              링크 복사
            </button>
          </div>

          <!-- 파일 다운로드 (CSV / JSON) -->
          <div class="pt-3 border-t border-slate-100 dark:border-slate-700/80 flex gap-2">
            <button id="btn-export-csv" class="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5">
              <span>CSV 다운로드</span>
            </button>
            <button id="btn-export-json" class="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5">
              <span>JSON 백업</span>
            </button>
          </div>
        </div>
      </div>
    `;

    // QR 코드 렌더링
    const canvas = document.getElementById('qr-canvas');
    sharing.renderQRCodeToCanvas(canvas, shareLink, 180);

    const closeModal = () => modal.innerHTML = '';
    document.getElementById('modal-close-btn').onclick = closeModal;

    document.getElementById('btn-copy-share-link').onclick = () => {
      const input = document.getElementById('share-link-input');
      input.select();
      navigator.clipboard.writeText(shareLink).then(() => {
        this.showToast('공유 링크가 클립보드에 복사되었습니다!');
      });
    };

    document.getElementById('btn-export-csv').onclick = () => {
      sharing.exportToCSV(wb);
      this.showToast('CSV 파일 다운로드가 시작되었습니다.');
    };

    document.getElementById('btn-export-json').onclick = () => {
      sharing.exportToJSON(wb);
      this.showToast('JSON 파일 다운로드가 시작되었습니다.');
    };
  }

  // 단어를 내 단어장에 담는 모달
  showSelectWordbookModal(wordObj) {
    const wordbooks = storage.getWordbooks();
    const modal = document.getElementById('modal-container');

    modal.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-slate-100 dark:border-slate-700">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-bold text-slate-800 dark:text-white">단어장에 담기</h3>
            <button id="modal-close-btn" class="p-2 text-slate-400 hover:text-slate-600 rounded-xl">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <div class="p-3.5 bg-blue-50 dark:bg-blue-900/30 rounded-2xl mb-4 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <span class="text-blue-600 dark:text-blue-400 font-extrabold text-sm block">${wordObj.word}</span>
            <span class="text-slate-500">${wordObj.meaning}</span>
          </div>

          <div class="space-y-2 max-h-60 overflow-y-auto mb-4">
            ${wordbooks.map(wb => `
              <button data-wb-id="${wb.id}" class="btn-select-target-wb w-full text-left p-3 rounded-2xl border border-slate-100 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-700 transition flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="w-7 h-7 rounded-xl flex items-center justify-center text-white font-bold text-xs" style="background-color: ${wb.color || '#3B82F6'}">
                    ${wb.title.charAt(0)}
                  </div>
                  <div>
                    <div class="font-bold text-xs text-slate-800 dark:text-white">${wb.title}</div>
                    <div class="text-[10px] text-slate-400">${wb.words.length}개 단어</div>
                  </div>
                </div>
                <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
              </button>
            `).join('')}
          </div>

          <button id="btn-create-new-wb-target" class="w-full py-2.5 rounded-xl border border-dashed border-blue-400 text-blue-600 dark:text-blue-400 text-xs font-bold hover:bg-blue-50 dark:hover:bg-slate-700 transition">
            + 새 단어장 만들어 담기
          </button>
        </div>
      </div>
    `;

    const closeModal = () => modal.innerHTML = '';
    document.getElementById('modal-close-btn').onclick = closeModal;

    modal.querySelectorAll('.btn-select-target-wb').forEach(btn => {
      btn.onclick = () => {
        const wbId = btn.getAttribute('data-wb-id');
        storage.addWordToWordbook(wbId, wordObj);
        closeModal();
        this.showToast(`"${wordObj.word}" 단어가 단어장에 담겼습니다!`);
      };
    });

    document.getElementById('btn-create-new-wb-target').onclick = () => {
      closeModal();
      this.showCreateWordbookModal();
    };
  }

  // 실시간 사전 검색 모달
  async openDictionaryModal(word) {
    const modal = document.getElementById('modal-container');
    modal.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 dark:border-slate-700 max-h-[85vh] flex flex-col">
          <div class="flex items-center justify-between mb-4 flex-shrink-0">
            <h3 class="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
              <span>온라인 영어 사전</span>
            </h3>
            <button id="modal-close-btn" class="p-2 text-slate-400 hover:text-slate-600 rounded-xl">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <div id="dict-modal-content" class="overflow-y-auto flex-1 space-y-4 pr-1">
            <div class="py-12 text-center text-slate-400 animate-pulse">
              사전 데이터를 조회하는 중입니다...
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('modal-close-btn').onclick = () => modal.innerHTML = '';

    const dictData = await dictionary.searchWord(word);
    const content = document.getElementById('dict-modal-content');
    if (!content) return;

    content.innerHTML = `
      <div>
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-baseline gap-3">
            <h2 class="text-3xl font-extrabold text-slate-900 dark:text-white">${dictData.word}</h2>
            <span class="text-sm font-mono text-slate-400">${dictData.phonetic || ''}</span>
          </div>
          <button id="btn-dict-modal-tts" class="p-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl hover:bg-blue-100 transition">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>
          </button>
        </div>

        <div class="space-y-4 mt-4">
          ${dictData.meanings.map(m => `
            <div class="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
              <span class="inline-block px-2.5 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-bold mb-2 uppercase">${m.partOfSpeech}</span>
              <ul class="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                ${m.definitions.map((d, idx) => `
                  <li class="pl-2 border-l-2 border-blue-400">
                    <p class="font-medium">${idx + 1}. ${d.definition}</p>
                    ${d.example ? `<p class="text-xs text-slate-400 mt-0.5 italic">"${d.example}"</p>` : ''}
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}

          ${dictData.synonyms && dictData.synonyms.length > 0 ? `
            <div class="p-3 bg-slate-50 dark:bg-slate-900/40 rounded-2xl text-xs">
              <span class="font-bold text-slate-400 uppercase text-[10px] block mb-1">유의어 (Synonyms):</span>
              <div class="flex flex-wrap gap-1.5">
                ${dictData.synonyms.map(s => `<span class="px-2 py-1 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700">${s}</span>`).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <div class="pt-5 mt-4 border-t border-slate-100 dark:border-slate-700">
          <button id="btn-dict-add-to-wb" class="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 transition">
            내 단어장에 담기
          </button>
        </div>
      </div>
    `;

    document.getElementById('btn-dict-modal-tts').onclick = () => tts.speak(dictData.word);
    document.getElementById('btn-dict-add-to-wb').onclick = () => {
      const firstDef = dictData.meanings[0]?.definitions[0]?.definition || '';
      this.showSelectWordbookModal({
        id: 'dict_' + Date.now(),
        word: dictData.word,
        phonetic: dictData.phonetic,
        pos: dictData.meanings[0]?.partOfSpeech || 'n.',
        meaning: firstDef,
        example: dictData.meanings[0]?.definitions[0]?.example || '',
        synonyms: dictData.synonyms
      });
    };
  }

  // =========================================================================
  // 3. 스마트 학습관 탭 (Study Arena Tab - Flashcard, Quiz, Spelling, Cloze)
  // =========================================================================
  renderStudyTab(container) {
    // 세션 진행 중이면 세션 뷰 렌더링
    if (this.activeStudySession) {
      if (this.activeStudyMode === 'flashcard') {
        this.renderFlashcardSessionView(container);
      } else if (this.activeStudyMode === 'multipleChoice' || this.activeStudyMode === 'cloze') {
        this.renderChoiceQuizSessionView(container);
      } else if (this.activeStudyMode === 'spelling') {
        this.renderSpellingSessionView(container);
      }
      return;
    }

    const wordbooks = storage.getWordbooks();
    const wrongAnswers = storage.getWrongAnswers();
    const bookmarks = storage.getBookmarks();

    container.innerHTML = `
      <div class="space-y-6">
        <!-- 상단 헤더 -->
        <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">스마트 학습관</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">플래시카드 간격반복(SM-2), 4지선다 객관식, 스펠링 쓰기, 예문 빈칸 퀴즈를 제공합니다.</p>
        </div>

        <!-- 1단계: 학습 대상 단어장/단원 선택 -->
        <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
          <h3 class="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-extrabold">1</span>
            <span>학습할 단어 범위를 선택하세요</span>
          </h3>

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3" id="study-source-selector">
            <!-- 2022 YBM 교과서 단원 -->
            <label class="cursor-pointer">
              <input type="radio" name="study-source" value="ybm_c1_u1" checked class="hidden peer">
              <div class="p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-700 peer-checked:border-blue-600 dark:peer-checked:border-blue-500 peer-checked:bg-blue-50/50 dark:peer-checked:bg-blue-900/20 transition">
                <span class="text-xs font-bold text-blue-600 dark:text-blue-400 block mb-1">공통영어1</span>
                <span class="text-sm font-extrabold text-slate-800 dark:text-white block">Lesson 1 전체</span>
                <span class="text-xs text-slate-400">교과서 핵심 10단어</span>
              </div>
            </label>

            <label class="cursor-pointer">
              <input type="radio" name="study-source" value="ybm_c1_u2" class="hidden peer">
              <div class="p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-700 peer-checked:border-blue-600 dark:peer-checked:border-blue-500 peer-checked:bg-blue-50/50 dark:peer-checked:bg-blue-900/20 transition">
                <span class="text-xs font-bold text-blue-600 dark:text-blue-400 block mb-1">공통영어1</span>
                <span class="text-sm font-extrabold text-slate-800 dark:text-white block">Lesson 2 전체</span>
                <span class="text-xs text-slate-400">교과서 핵심 10단어</span>
              </div>
            </label>

            <label class="cursor-pointer">
              <input type="radio" name="study-source" value="ybm_c2_u1" class="hidden peer">
              <div class="p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-700 peer-checked:border-blue-600 dark:peer-checked:border-blue-500 peer-checked:bg-blue-50/50 dark:peer-checked:bg-blue-900/20 transition">
                <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400 block mb-1">공통영어2</span>
                <span class="text-sm font-extrabold text-slate-800 dark:text-white block">Lesson 1 전체</span>
                <span class="text-xs text-slate-400">교과서 핵심 10단어</span>
              </div>
            </label>

            <!-- 오답 노트 단어들 -->
            <label class="cursor-pointer">
              <input type="radio" name="study-source" value="source_wrongs" class="hidden peer" ${wrongAnswers.length === 0 ? 'disabled' : ''}>
              <div class="p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-700 peer-checked:border-rose-600 peer-checked:bg-rose-50/50 dark:peer-checked:bg-rose-900/20 transition ${wrongAnswers.length === 0 ? 'opacity-40 cursor-not-allowed' : ''}">
                <span class="text-xs font-bold text-rose-500 block mb-1">집중 복습</span>
                <span class="text-sm font-extrabold text-slate-800 dark:text-white block">오답노트 단어</span>
                <span class="text-xs text-slate-400">${wrongAnswers.length}개 오답 단어</span>
              </div>
            </label>

            <!-- 즐겨찾기 단어들 -->
            <label class="cursor-pointer">
              <input type="radio" name="study-source" value="source_bookmarks" class="hidden peer" ${bookmarks.length === 0 ? 'disabled' : ''}>
              <div class="p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-700 peer-checked:border-amber-500 peer-checked:bg-amber-50/50 dark:peer-checked:bg-amber-900/20 transition ${bookmarks.length === 0 ? 'opacity-40 cursor-not-allowed' : ''}">
                <span class="text-xs font-bold text-amber-500 block mb-1">별표 단어</span>
                <span class="text-sm font-extrabold text-slate-800 dark:text-white block">즐겨찾기 단어</span>
                <span class="text-xs text-slate-400">${bookmarks.length}개 북마크</span>
              </div>
            </label>

            <!-- 나만의 단어장 -->
            ${wordbooks.map(wb => `
              <label class="cursor-pointer">
                <input type="radio" name="study-source" value="wb_${wb.id}" class="hidden peer" ${wb.words.length === 0 ? 'disabled' : ''}>
                <div class="p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-700 peer-checked:border-purple-600 peer-checked:bg-purple-50/50 dark:peer-checked:bg-purple-900/20 transition ${wb.words.length === 0 ? 'opacity-40 cursor-not-allowed' : ''}">
                  <span class="text-xs font-bold text-purple-600 dark:text-purple-400 block mb-1">나만의 단어장</span>
                  <span class="text-sm font-extrabold text-slate-800 dark:text-white block truncate">${wb.title}</span>
                  <span class="text-xs text-slate-400">${wb.words.length}개 단어</span>
                </div>
              </label>
            `).join('')}
          </div>
        </div>

        <!-- 2단계: 학습 모드 선택 카드 그리드 -->
        <div class="space-y-4">
          <h3 class="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-extrabold">2</span>
            <span>학습 모드를 선택하여 시작하세요</span>
          </h3>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <!-- 1. 3D 플래시카드 -->
            <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 custom-shadow custom-shadow-hover flex flex-col justify-between">
              <div>
                <div class="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                </div>
                <h4 class="text-lg font-bold text-slate-800 dark:text-white mb-1">3D 플래시카드</h4>
                <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">카드 뒤집기 & 망각곡선(SM-2) 기반 3단계 난이도 복습.</p>
              </div>
              <button class="btn-launch-mode w-full mt-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/25 transition" data-mode="flashcard">
                플래시카드 시작
              </button>
            </div>

            <!-- 2. 4지선다 퀴즈 -->
            <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 custom-shadow custom-shadow-hover flex flex-col justify-between">
              <div>
                <div class="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <h4 class="text-lg font-bold text-slate-800 dark:text-white mb-1">4지선다 퀴즈</h4>
                <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">영단어와 한글 뜻을 빠르게 연결하는 객관식 테스트.</p>
              </div>
              <button class="btn-launch-mode w-full mt-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-500/25 transition" data-mode="multipleChoice">
                4지선다 퀴즈 시작
              </button>
            </div>

            <!-- 3. 스펠링 쓰기 -->
            <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 custom-shadow custom-shadow-hover flex flex-col justify-between">
              <div>
                <div class="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                </div>
                <h4 class="text-lg font-bold text-slate-800 dark:text-white mb-1">스펠링 철자 쓰기</h4>
                <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">뜻과 발음을 듣고 알파벳을 직접 타이핑하여 정확한 암기.</p>
              </div>
              <button class="btn-launch-mode w-full mt-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-md shadow-purple-500/25 transition" data-mode="spelling">
                스펠링 쓰기 시작
              </button>
            </div>

            <!-- 4. 예문 빈칸 채우기 -->
            <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 custom-shadow custom-shadow-hover flex flex-col justify-between">
              <div>
                <div class="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"></path></svg>
                </div>
                <h4 class="text-lg font-bold text-slate-800 dark:text-white mb-1">예문 빈칸 채우기</h4>
                <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">교과서 실전 문맥 속에서 핵심 어휘 빈칸을 맞히는 훈련.</p>
              </div>
              <button class="btn-launch-mode w-full mt-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-md shadow-amber-500/25 transition" data-mode="cloze">
                빈칸 채우기 시작
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    // 학습 모드 시작 버튼 핸들러
    container.querySelectorAll('.btn-launch-mode').forEach(btn => {
      btn.onclick = () => {
        const mode = btn.getAttribute('data-mode');
        const selectedSourceVal = document.querySelector('input[name="study-source"]:checked')?.value || 'ybm_c1_u1';
        
        let sourceObj = { type: 'textbook', tbId: 'ybm_common_1', unitNum: 1 };
        if (selectedSourceVal === 'ybm_c1_u1') {
          sourceObj = { type: 'textbook', tbId: 'ybm_common_1', unitNum: 1 };
        } else if (selectedSourceVal === 'ybm_c1_u2') {
          sourceObj = { type: 'textbook', tbId: 'ybm_common_1', unitNum: 2 };
        } else if (selectedSourceVal === 'ybm_c2_u1') {
          sourceObj = { type: 'textbook', tbId: 'ybm_common_2', unitNum: 1 };
        } else if (selectedSourceVal === 'source_wrongs') {
          sourceObj = { type: 'wrongs' };
        } else if (selectedSourceVal === 'source_bookmarks') {
          sourceObj = { type: 'bookmarks' };
        } else if (selectedSourceVal.startsWith('wb_')) {
          sourceObj = { type: 'customWordbook', wbId: selectedSourceVal.replace('wb_', '') };
        }

        this.startStudySession(mode, sourceObj);
      };
    });
  }

  // 학습 세션 시작
  startStudySession(mode, source) {
    let wordPool = [];

    if (source.type === 'textbook') {
      const tb = YBM_CURRICULUM_DATA.textbooks.find(t => t.id === source.tbId) || YBM_CURRICULUM_DATA.textbooks[0];
      const unit = tb.units.find(u => u.unitNumber === source.unitNum) || tb.units[0];
      wordPool = unit ? [...unit.words] : [];
    } else if (source.type === 'customWordbook') {
      const wb = storage.getWordbookById(source.wbId);
      wordPool = wb ? [...wb.words] : [];
    } else if (source.type === 'wrongs') {
      wordPool = storage.getWrongAnswers();
    } else if (source.type === 'bookmarks') {
      wordPool = storage.getBookmarks();
    }

    if (wordPool.length === 0) {
      alert('학습할 단어가 없습니다. 먼저 단어를 등록해 주세요.');
      return;
    }

    const engine = new QuizEngine(wordPool);
    let items = [];

    if (mode === 'flashcard') {
      items = engine.generateFlashcardDeck();
    } else if (mode === 'multipleChoice') {
      items = engine.generateMultipleChoiceQuiz(10, 'wordToMeaning');
    } else if (mode === 'spelling') {
      items = engine.generateSpellingQuiz(10);
    } else if (mode === 'cloze') {
      items = engine.generateSentenceClozeQuiz(10);
    }

    this.activeStudyMode = mode;
    this.activeStudySession = {
      items: items,
      currentIndex: 0,
      correctCount: 0,
      wrongCount: 0,
      answersLog: [],
      isFlipped: false,
      isAnswered: false,
      startTime: Date.now()
    };

    this.render();
  }

  // 세션 종료
  exitStudySession() {
    if (this.activeStudySession && this.activeStudySession.currentIndex > 0) {
      storage.recordStudySession(this.activeStudySession.currentIndex);
    }
    this.activeStudySession = null;
    this.activeStudyMode = null;
    this.render();
  }

  // -------------------------------------------------------------------------
  // 3-A. 3D 플래시카드 세션 화면
  // -------------------------------------------------------------------------
  renderFlashcardSessionView(container) {
    const session = this.activeStudySession;
    const currentWord = session.items[session.currentIndex];
    const totalCount = session.items.length;
    const progressPercent = Math.round(((session.currentIndex + 1) / totalCount) * 100);

    container.innerHTML = `
      <div class="max-w-2xl mx-auto space-y-6">
        <!-- 상단 진행률 및 종료 바 -->
        <div class="flex items-center justify-between">
          <button id="btn-exit-study" class="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-xl transition flex items-center gap-1 text-xs font-bold">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            <span>학습 종료</span>
          </button>

          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-600 dark:text-slate-300">${session.currentIndex + 1} / ${totalCount}</span>
            <div class="w-32 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div class="h-full bg-blue-600 rounded-full transition-all duration-300" style="width: ${progressPercent}%"></div>
            </div>
          </div>
        </div>

        <!-- 3D 뒤집기 카드 본체 -->
        <div class="perspective-1000 min-h-[380px] w-full cursor-pointer" id="flashcard-box">
          <div class="card-flip-inner relative w-full h-full min-h-[380px] transform-style-3d ${session.isFlipped ? 'card-flipped' : ''}" id="flashcard-inner">
            
            <!-- 앞면 (Front: 영단어 + 발음기호) -->
            <div class="absolute inset-0 w-full h-full backface-hidden bg-white dark:bg-slate-800 rounded-3xl p-8 border-2 border-slate-100 dark:border-slate-700 shadow-xl flex flex-col justify-between items-center text-center">
              <div class="w-full flex justify-between items-center text-xs text-slate-400">
                <span class="font-bold px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 uppercase">${currentWord.pos || 'Word'}</span>
                <span class="text-[11px]">카드를 탭하여 뜻 확인</span>
              </div>

              <div class="my-auto space-y-3">
                <h2 class="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">${currentWord.word}</h2>
                <p class="text-base font-mono text-slate-400">${currentWord.phonetic || ''}</p>
                <button id="btn-fc-tts" class="p-3 rounded-2xl bg-blue-50 dark:bg-slate-700 text-blue-600 dark:text-blue-400 hover:bg-blue-100 transition inline-flex items-center gap-2 text-xs font-bold">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>
                  <span>발음 듣기</span>
                </button>
              </div>

              <div class="text-xs text-slate-400 flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                <span>클릭하면 뒷면(뜻/예문)으로 뒤집힙니다</span>
              </div>
            </div>

            <!-- 뒷면 (Back: 한글 뜻 + 교과서 예문) -->
            <div class="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-8 border-2 border-indigo-500/30 shadow-2xl flex flex-col justify-between items-center text-center">
              <div class="w-full flex justify-between items-center text-xs text-indigo-300">
                <span class="font-bold uppercase tracking-wider">${currentWord.word}</span>
                <span class="text-[11px]">난이도 선택하여 다음으로</span>
              </div>

              <div class="my-auto space-y-4 max-w-lg">
                <h3 class="text-3xl font-black text-white">${currentWord.meaning}</h3>
                ${currentWord.example ? `
                  <div class="p-4 bg-white/10 rounded-2xl text-xs text-left border border-white/10">
                    <p class="font-semibold text-indigo-100 leading-relaxed">${currentWord.example}</p>
                    ${currentWord.exampleKo ? `<p class="text-indigo-300/80 mt-1 leading-relaxed">${currentWord.exampleKo}</p>` : ''}
                  </div>
                ` : ''}
              </div>

              <div class="text-xs text-indigo-300">
                에빙하우스 망각곡선 간격반복에 기록됩니다
              </div>
            </div>

          </div>
        </div>

        <!-- 하단 간격 반복 난이도 평가 버튼 (모름 / 알쏭달쏭 / 완벽 암기) -->
        <div class="grid grid-cols-3 gap-3">
          <button id="btn-fc-again" class="py-3.5 px-2 bg-rose-50 hover:bg-rose-100 dark:bg-rose-900/30 dark:hover:bg-rose-900/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 rounded-2xl font-extrabold text-xs transition flex flex-col items-center gap-1">
            <span>❌ 아직 모름</span>
            <span class="text-[10px] font-normal opacity-80">1일 뒤 다시 복습</span>
          </button>
          
          <button id="btn-fc-hard" class="py-3.5 px-2 bg-amber-50 hover:bg-amber-100 dark:bg-amber-900/30 dark:hover:bg-amber-900/50 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 rounded-2xl font-extrabold text-xs transition flex flex-col items-center gap-1">
            <span>🤔 알쏭달쏭</span>
            <span class="text-[10px] font-normal opacity-80">3일 뒤 복습</span>
          </button>
          
          <button id="btn-fc-easy" class="py-3.5 px-2 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:hover:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 rounded-2xl font-extrabold text-xs transition flex flex-col items-center gap-1">
            <span>✨ 완벽 암기</span>
            <span class="text-[10px] font-normal opacity-80">7일 뒤 복습</span>
          </button>
        </div>
      </div>
    `;

    // 이벤트 리스너
    document.getElementById('btn-exit-study').onclick = () => this.exitStudySession();

    const flashcardBox = document.getElementById('flashcard-box');
    flashcardBox.onclick = () => {
      session.isFlipped = !session.isFlipped;
      document.getElementById('flashcard-inner').classList.toggle('card-flipped', session.isFlipped);
    };

    document.getElementById('btn-fc-tts').onclick = (e) => {
      e.stopPropagation();
      tts.speak(currentWord.word);
    };

    const nextCard = (status) => {
      if (status === 'again') {
        storage.addWrongAnswer(currentWord);
      }
      session.isFlipped = false;
      session.currentIndex += 1;
      if (session.currentIndex >= session.items.length) {
        this.renderStudyResultView(container);
      } else {
        this.renderFlashcardSessionView(container);
      }
    };

    document.getElementById('btn-fc-again').onclick = () => nextCard('again');
    document.getElementById('btn-fc-hard').onclick = () => nextCard('hard');
    document.getElementById('btn-fc-easy').onclick = () => nextCard('easy');
  }

  // -------------------------------------------------------------------------
  // 3-B. 4지선다 & 예문 빈칸 퀴즈 세션 화면
  // -------------------------------------------------------------------------
  renderChoiceQuizSessionView(container) {
    const session = this.activeStudySession;
    const currentQuiz = session.items[session.currentIndex];
    const totalCount = session.items.length;
    const progressPercent = Math.round(((session.currentIndex + 1) / totalCount) * 100);

    container.innerHTML = `
      <div class="max-w-2xl mx-auto space-y-6">
        <!-- 상단 진행률 바 -->
        <div class="flex items-center justify-between">
          <button id="btn-exit-study" class="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-xl transition flex items-center gap-1 text-xs font-bold">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            <span>퀴즈 종료</span>
          </button>

          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-600 dark:text-slate-300">정답 ${session.correctCount} / 오답 ${session.wrongCount}</span>
            <div class="w-28 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div class="h-full bg-blue-600 rounded-full transition-all duration-300" style="width: ${progressPercent}%"></div>
            </div>
          </div>
        </div>

        <!-- 퀴즈 문제 카드 -->
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-8 border-2 border-slate-100 dark:border-slate-700 shadow-xl text-center space-y-3">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold">
            <span>QUESTION ${session.currentIndex + 1} OF ${totalCount}</span>
          </div>

          ${currentQuiz.type === 'cloze' ? `
            <div class="py-4 space-y-2">
              <h3 class="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white leading-relaxed">${currentQuiz.promptSentence}</h3>
              <p class="text-sm text-slate-400 font-medium">${currentQuiz.sentenceKo || ''}</p>
            </div>
          ` : `
            <div class="py-4 space-y-2">
              <h2 class="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">${currentQuiz.prompt}</h2>
              ${currentQuiz.phonetic ? `<p class="text-sm font-mono text-slate-400">${currentQuiz.phonetic}</p>` : ''}
              <button id="btn-quiz-tts" class="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition inline-flex items-center gap-1 text-xs font-bold">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>
                <span>발음</span>
              </button>
            </div>
          `}
        </div>

        <!-- 4지선다 보기 옵션 목록 -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" id="quiz-options-grid">
          ${currentQuiz.options.map((opt, i) => `
            <button class="btn-quiz-option p-4 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white font-bold text-sm hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-slate-700 transition flex items-center gap-3 text-left" data-index="${i}" data-correct="${opt.isCorrect}">
              <span class="w-7 h-7 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-black flex items-center justify-center flex-shrink-0">${i + 1}</span>
              <span class="flex-1">${opt.text}</span>
            </button>
          `).join('')}
        </div>

        <!-- 피드백 & 다음 버튼 (답안 선택 후 노출) -->
        <div id="quiz-feedback-box" class="hidden p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-between">
          <div id="feedback-text" class="text-sm font-bold"></div>
          <button id="btn-next-quiz" class="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-md transition">
            다음 문제 ➔
          </button>
        </div>
      </div>
    `;

    document.getElementById('btn-exit-study').onclick = () => this.exitStudySession();

    if (document.getElementById('btn-quiz-tts')) {
      document.getElementById('btn-quiz-tts').onclick = () => tts.speak(currentQuiz.wordObj?.word || currentQuiz.prompt);
    }

    const optionButtons = container.querySelectorAll('.btn-quiz-option');
    optionButtons.forEach(btn => {
      btn.onclick = () => {
        if (session.isAnswered) return;
        session.isAnswered = true;

        const isCorrect = btn.getAttribute('data-correct') === 'true';
        const feedbackBox = document.getElementById('quiz-feedback-box');
        const feedbackText = document.getElementById('feedback-text');

        if (isCorrect) {
          btn.classList.add('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-950/40', 'text-emerald-700', 'dark:text-emerald-300');
          session.correctCount += 1;
          feedbackText.className = 'text-sm font-bold text-emerald-600 dark:text-emerald-400';
          feedbackText.innerHTML = '🎉 정답입니다! 완벽해요!';
        } else {
          btn.classList.add('border-rose-500', 'bg-rose-50', 'dark:bg-rose-950/40', 'text-rose-700', 'dark:text-rose-300', 'animate-shake');
          session.wrongCount += 1;
          storage.addWrongAnswer(currentQuiz.wordObj, btn.innerText);
          
          // 정답 버튼 초록색 하이라이트
          optionButtons.forEach(b => {
            if (b.getAttribute('data-correct') === 'true') {
              b.classList.add('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-950/40');
            }
          });

          feedbackText.className = 'text-sm font-bold text-rose-600 dark:text-rose-400';
          feedbackText.innerHTML = `❌ 오답 (정답: <strong>${currentQuiz.correctAnswer}</strong>) - 오답노트에 추가되었습니다.`;
        }

        feedbackBox.classList.remove('hidden');
      };
    });

    document.getElementById('btn-next-quiz').onclick = () => {
      session.isAnswered = false;
      session.currentIndex += 1;
      if (session.currentIndex >= session.items.length) {
        this.renderStudyResultView(container);
      } else {
        this.renderChoiceQuizSessionView(container);
      }
    };
  }

  // -------------------------------------------------------------------------
  // 3-C. 스펠링 철자 쓰기 세션 화면
  // -------------------------------------------------------------------------
  renderSpellingSessionView(container) {
    const session = this.activeStudySession;
    const currentQuiz = session.items[session.currentIndex];
    const totalCount = session.items.length;
    const progressPercent = Math.round(((session.currentIndex + 1) / totalCount) * 100);

    container.innerHTML = `
      <div class="max-w-2xl mx-auto space-y-6">
        <!-- 상단 진행률 바 -->
        <div class="flex items-center justify-between">
          <button id="btn-exit-study" class="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-xl transition flex items-center gap-1 text-xs font-bold">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            <span>스펠링 종료</span>
          </button>

          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-600 dark:text-slate-300">정답 ${session.correctCount} / 오답 ${session.wrongCount}</span>
            <div class="w-28 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div class="h-full bg-purple-600 rounded-full transition-all duration-300" style="width: ${progressPercent}%"></div>
            </div>
          </div>
        </div>

        <!-- 스펠링 문제 카드 -->
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-8 border-2 border-slate-100 dark:border-slate-700 shadow-xl text-center space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs font-bold">
            <span>SPELLING TEST ${session.currentIndex + 1} OF ${totalCount}</span>
          </div>

          <div class="py-2 space-y-2">
            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">${currentQuiz.promptMeaning}</h2>
            <p class="text-xs font-mono text-purple-500 font-bold">${currentQuiz.pos || 'n.'} | 힌트: ${currentQuiz.hintMask}</p>
          </div>

          <button id="btn-spell-tts" class="p-3 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-2xl hover:bg-purple-100 transition inline-flex items-center gap-2 text-xs font-bold">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>
            <span>발음 다시 듣기</span>
          </button>

          <!-- 스펠링 입력 폼 -->
          <form id="form-spelling" class="max-w-md mx-auto pt-4 space-y-3">
            <input id="input-spelling" type="text" autocomplete="off" autofocus placeholder="알파벳을 입력하세요..." class="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-center text-xl font-bold tracking-widest text-slate-900 dark:text-white outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500">
            
            <div class="flex gap-2">
              <button type="submit" class="flex-1 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold text-sm shadow-md transition">
                정답 확인
              </button>
            </div>
          </form>
        </div>

        <!-- 피드백 박스 -->
        <div id="spelling-feedback-box" class="hidden p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-between">
          <div id="spelling-feedback-text" class="text-sm font-bold"></div>
          <button id="btn-next-spelling" class="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold text-xs shadow-md transition">
            다음 단어 ➔
          </button>
        </div>
      </div>
    `;

    document.getElementById('btn-exit-study').onclick = () => this.exitStudySession();
    document.getElementById('btn-spell-tts').onclick = () => tts.speak(currentQuiz.targetWord);

    const form = document.getElementById('form-spelling');
    const input = document.getElementById('input-spelling');
    const feedbackBox = document.getElementById('spelling-feedback-box');
    const feedbackText = document.getElementById('spelling-feedback-text');

    form.onsubmit = (e) => {
      e.preventDefault();
      if (session.isAnswered) return;
      session.isAnswered = true;

      const userInput = input.value.trim().toLowerCase();
      const isCorrect = userInput === currentQuiz.targetWord;

      if (isCorrect) {
        session.correctCount += 1;
        input.classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-700');
        feedbackText.className = 'text-sm font-bold text-emerald-600';
        feedbackText.innerHTML = '🎉 완벽한 스펠링입니다!';
      } else {
        session.wrongCount += 1;
        input.classList.add('border-rose-500', 'bg-rose-50', 'text-rose-700', 'animate-shake');
        storage.addWrongAnswer(currentQuiz.wordObj, userInput);
        feedbackText.className = 'text-sm font-bold text-rose-600';
        feedbackText.innerHTML = `❌ 오답! 정답은: <strong class="text-purple-600 text-base">${currentQuiz.targetWord}</strong> 입니다.`;
      }

      feedbackBox.classList.remove('hidden');
    };

    document.getElementById('btn-next-spelling').onclick = () => {
      session.isAnswered = false;
      session.currentIndex += 1;
      if (session.currentIndex >= session.items.length) {
        this.renderStudyResultView(container);
      } else {
        this.renderSpellingSessionView(container);
      }
    };
  }

  // -------------------------------------------------------------------------
  // 3-D. 학습 결과 리포트 화면
  // -------------------------------------------------------------------------
  renderStudyResultView(container) {
    const session = this.activeStudySession;
    const total = session.items.length;
    const correct = session.correctCount;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 100;

    storage.recordStudySession(total);

    container.innerHTML = `
      <div class="max-w-md mx-auto space-y-6 text-center animate-pop">
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 shadow-2xl space-y-5">
          <div class="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
          </div>

          <div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white">학습을 완료했습니다!</h2>
            <p class="text-xs text-slate-400 mt-1">오늘의 영단어 암기 목표를 달성했습니다.</p>
          </div>

          <div class="grid grid-cols-2 gap-3 py-3">
            <div class="p-4 bg-blue-50 dark:bg-blue-900/30 rounded-2xl">
              <span class="text-[11px] font-bold text-slate-400 block uppercase">학습 단어 수</span>
              <span class="text-2xl font-black text-blue-600 dark:text-blue-400">${total}개</span>
            </div>
            <div class="p-4 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl">
              <span class="text-[11px] font-bold text-slate-400 block uppercase">정답률</span>
              <span class="text-2xl font-black text-emerald-600 dark:text-emerald-400">${accuracy}%</span>
            </div>
          </div>

          <div class="flex flex-col gap-2">
            <button id="btn-result-restart" class="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-blue-500/25 transition">
              다시 한 번 학습하기
            </button>
            <button id="btn-result-home" class="w-full py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-2xl font-bold text-sm transition">
              학습관 메인으로 이동
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-result-restart').onclick = () => {
      this.startStudySession(this.activeStudyMode, { type: 'textbook', tbId: 'ybm_common_1', unitNum: 1 });
    };

    document.getElementById('btn-result-home').onclick = () => {
      this.exitStudySession();
    };
  }

  // =========================================================================
  // 4. 오답노트 & 즐겨찾기 탭 (Wrong Answers Tab)
  // =========================================================================
  renderWrongAnswersTab(container) {
    const wrongAnswers = storage.getWrongAnswers();
    const bookmarks = storage.getBookmarks();

    container.innerHTML = `
      <div class="space-y-6">
        <!-- 상단 헤더 -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">오답노트 & 즐겨찾기</h1>
            <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">퀴즈에서 틀렸던 단어들을 집중적으로 재복습하여 완벽히 정복하세요.</p>
          </div>

          ${wrongAnswers.length > 0 ? `
            <div class="flex gap-2">
              <button id="btn-study-wrongs" class="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl font-bold text-xs shadow-lg shadow-rose-500/25 transition flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                <span>오답 집중 퀴즈 풀기 (${wrongAnswers.length})</span>
              </button>
              <button id="btn-clear-wrongs" class="p-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-2xl border border-slate-200 dark:border-slate-700 transition" title="오답 전체 초기화">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              </button>
            </div>
          ` : ''}
        </div>

        <!-- 탭 전환 (오답노트 vs 즐겨찾기) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${wrongAnswers.length > 0 ? wrongAnswers.map(w => `
            <div class="bg-white dark:bg-slate-800 rounded-3xl p-5 border-l-4 border-l-rose-500 border-t border-r border-b border-slate-100 dark:border-slate-700/80 custom-shadow flex flex-col justify-between">
              <div>
                <div class="flex items-start justify-between gap-2 mb-2">
                  <div class="flex items-baseline gap-2">
                    <h3 class="text-xl font-extrabold text-slate-800 dark:text-white">${w.word}</h3>
                    <span class="text-xs font-mono text-slate-400">${w.phonetic || ''}</span>
                    <span class="px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 font-bold text-xs">${w.wrongCount || 1}회 틀림</span>
                  </div>
                  <button class="btn-card-tts p-2 text-slate-400 hover:text-blue-600 rounded-xl" data-word="${w.word}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>
                  </button>
                </div>
                <div class="text-base font-bold text-slate-700 dark:text-slate-200 mb-2">${w.meaning}</div>
                ${w.example ? `
                  <div class="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-3 border border-slate-100 dark:border-slate-800 text-xs">
                    <p class="font-medium text-slate-700 dark:text-slate-300">${w.example}</p>
                  </div>
                ` : ''}
              </div>

              <div class="pt-3 mt-3 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center text-xs">
                <span class="text-slate-400">최근 오답: ${new Date(w.lastWrongAt || Date.now()).toLocaleDateString()}</span>
                <button class="btn-remove-wrong text-rose-500 hover:underline font-bold" data-word-id="${w.id}">
                  암기 완료 (오답노트에서 삭제)
                </button>
              </div>
            </div>
          `).join('') : `
            <div class="col-span-full py-16 text-center text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
              <svg class="w-12 h-12 mx-auto mb-3 text-emerald-500 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <p class="font-bold text-slate-700 dark:text-slate-300">틀린 단어가 없습니다!</p>
              <p class="text-xs text-slate-400 mt-1">퀴즈를 풀면서 틀린 단어가 생기면 이곳에 자동으로 정리됩니다.</p>
            </div>
          `}
        </div>
      </div>
    `;

    if (document.getElementById('btn-study-wrongs')) {
      document.getElementById('btn-study-wrongs').onclick = () => {
        this.startStudySession('multipleChoice', { type: 'wrongs' });
      };
      document.getElementById('btn-clear-wrongs').onclick = () => {
        if (confirm('오답노트를 모두 초기화하시겠습니까?')) {
          storage.clearWrongAnswers();
          this.showToast('오답노트가 초기화되었습니다.');
          this.render();
        }
      };
    }

    container.querySelectorAll('.btn-card-tts').forEach(btn => {
      btn.onclick = () => tts.speak(btn.getAttribute('data-word'));
    });

    container.querySelectorAll('.btn-remove-wrong').forEach(btn => {
      btn.onclick = () => {
        const wordId = btn.getAttribute('data-word-id');
        storage.removeWrongAnswer(wordId);
        this.showToast('오답노트에서 제거되었습니다.');
        this.render();
      };
    });
  }

  // =========================================================================
  // 5. 실시간 온라인 영어 사전 탭 (Dictionary Tab)
  // =========================================================================
  renderDictionaryTab(container) {
    container.innerHTML = `
      <div class="space-y-6">
        <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">온라인 영어 사전</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">궁금한 영단어를 검색하여 발음, 뜻, 예문, 유의어를 확인하고 단어장에 추가하세요.</p>
          
          <div class="mt-4 flex gap-2">
            <div class="relative flex-1">
              <input id="dict-search-input" type="text" placeholder="영단어 입력 (예: resilience, sustainable)..." class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl pl-11 pr-4 py-3 text-base text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500">
              <svg class="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <button id="btn-dict-search-submit" class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-blue-500/25 transition">
              검색
            </button>
          </div>
        </div>

        <div id="dict-search-result-container" class="min-h-[250px]">
          <div class="py-16 text-center text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
            <svg class="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
            <p class="font-bold">검색어를 입력하고 검색 버튼을 누르세요.</p>
          </div>
        </div>
      </div>
    `;

    const input = document.getElementById('dict-search-input');
    const submitBtn = document.getElementById('btn-dict-search-submit');

    const handleSearch = () => {
      const query = input.value.trim();
      if (query) this.performDictionarySearch(query);
    };

    submitBtn.onclick = handleSearch;
    input.onkeypress = (e) => {
      if (e.key === 'Enter') handleSearch();
    };
  }

  async performDictionarySearch(word) {
    const resultBox = document.getElementById('dict-search-result-container');
    if (!resultBox) return;

    resultBox.innerHTML = `
      <div class="py-16 text-center text-slate-400 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 animate-pulse">
        <div class="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        <p class="font-bold">"${word}" 단어 정보를 실시간 조회 중...</p>
      </div>
    `;

    const data = await dictionary.searchWord(word);

    resultBox.innerHTML = `
      <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700 shadow-xl space-y-5 animate-pop">
        <div class="flex items-center justify-between">
          <div class="flex items-baseline gap-3 flex-wrap">
            <h2 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">${data.word}</h2>
            <span class="text-sm font-mono text-slate-400">${data.phonetic || ''}</span>
          </div>
          <div class="flex items-center gap-2">
            <button id="btn-dict-tts-action" class="p-3 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl hover:bg-blue-100 transition">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>
            </button>
            <button id="btn-dict-add-action" class="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-xs shadow-md transition flex items-center gap-1.5">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
              <span>단어장에 담기</span>
            </button>
          </div>
        </div>

        <div class="space-y-4">
          ${data.meanings.map(m => `
            <div class="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-5 border border-slate-100 dark:border-slate-800">
              <span class="inline-block px-2.5 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-bold mb-3 uppercase">${m.partOfSpeech}</span>
              <div class="space-y-3">
                ${m.definitions.map((d, idx) => `
                  <div class="pl-3 border-l-2 border-blue-400">
                    <p class="font-medium text-slate-800 dark:text-slate-200 text-sm">${idx + 1}. ${d.definition}</p>
                    ${d.example ? `<p class="text-xs text-slate-400 mt-1 italic">"${d.example}"</p>` : ''}
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}

          ${data.synonyms && data.synonyms.length > 0 ? `
            <div class="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl text-xs">
              <span class="font-bold text-slate-400 uppercase text-[10px] block mb-2">유의어 (Synonyms):</span>
              <div class="flex flex-wrap gap-2">
                ${data.synonyms.map(s => `<span class="px-2.5 py-1 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl border border-slate-200 dark:border-slate-700">${s}</span>`).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    document.getElementById('btn-dict-tts-action').onclick = () => tts.speak(data.word);
    document.getElementById('btn-dict-add-action').onclick = () => {
      this.showSelectWordbookModal({
        id: 'dict_' + Date.now(),
        word: data.word,
        phonetic: data.phonetic,
        pos: data.meanings[0]?.partOfSpeech || 'n.',
        meaning: data.meanings[0]?.definitions[0]?.definition || '',
        example: data.meanings[0]?.definitions[0]?.example || '',
        synonyms: data.synonyms
      });
    };
  }

  // =========================================================================
  // 6. 환경 설정 및 통계 탭 (Settings Tab)
  // =========================================================================
  renderSettingsTab(container) {
    const settings = storage.getSettings();
    const streak = storage.getStreakData();
    const wordbooks = storage.getWordbooks();
    const totalCustomWords = wordbooks.reduce((acc, wb) => acc + wb.words.length, 0);

    container.innerHTML = `
      <div class="max-w-2xl mx-auto space-y-6">
        <!-- 상단 헤더 -->
        <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">설정 & 학습 통계</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">발음 음성 설정 및 나의 학습 기록을 확인하세요.</p>
        </div>

        <!-- 학습 스트릭 & 누적 통계 카드 -->
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div class="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 custom-shadow text-center">
            <span class="text-2xl mb-1 block">🔥</span>
            <span class="text-xs font-bold text-slate-400 block">연속 학습일</span>
            <span class="text-2xl font-black text-amber-500">${streak.currentStreak || 1}일</span>
          </div>

          <div class="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 custom-shadow text-center">
            <span class="text-2xl mb-1 block">📚</span>
            <span class="text-xs font-bold text-slate-400 block">누적 암기 단어</span>
            <span class="text-2xl font-black text-blue-600 dark:text-blue-400">${streak.totalStudiedWords || 0}개</span>
          </div>

          <div class="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 custom-shadow text-center col-span-2 sm:col-span-1">
            <span class="text-2xl mb-1 block">⭐</span>
            <span class="text-xs font-bold text-slate-400 block">나만의 단어 수</span>
            <span class="text-2xl font-black text-purple-600 dark:text-purple-400">${totalCustomWords}개</span>
          </div>
        </div>

        <!-- TTS 오디오 설정 -->
        <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
          <h3 class="text-base font-bold text-slate-800 dark:text-white">TTS 발음 음성 설정</h3>
          
          <div class="space-y-3">
            <div>
              <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">발음 속도 (${settings.ttsSpeed || 0.9}x)</label>
              <input id="setting-tts-speed" type="range" min="0.6" max="1.3" step="0.1" value="${settings.ttsSpeed || 0.9}" class="w-full">
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">발음 억양</label>
              <select id="setting-tts-accent" class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-white outline-none">
                <option value="en-US" ${(settings.ttsAccent || 'en-US') === 'en-US' ? 'selected' : ''}>미국식 영어 (US English)</option>
                <option value="en-GB" ${settings.ttsAccent === 'en-GB' ? 'selected' : ''}>영국식 영어 (UK English)</option>
              </select>
            </div>

            <button id="btn-test-tts" class="py-2.5 px-4 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold transition">
              🔊 발음 테스트 듣기
            </button>
          </div>
        </div>

        <!-- 앱 정보 및 PWA 가이드 -->
        <div class="bg-slate-50 dark:bg-slate-800/60 p-6 rounded-3xl border border-slate-100 dark:border-slate-700/80 text-xs text-slate-500 dark:text-slate-400 space-y-2">
          <h4 class="font-bold text-slate-700 dark:text-slate-300 text-sm">📱 스마트폰(iOS / Android) 홈 화면 추가 가이드</h4>
          <p>• <strong>아이폰(iOS)</strong>: Safari 하단의 [공유] 버튼 ➔ [홈 화면에 추가]를 누르면 정식 앱처럼 사용할 수 있습니다.</p>
          <p>• <strong>안드로이드(Android)</strong>: Chrome 우측 상단 메뉴 ➔ [앱 설치] 또는 [홈 화면에 추가]를 누르세요.</p>
          <p class="pt-2 text-[11px] text-slate-400">VocaQuest v1.0.0 | 2022 개정 교육과정 고등 YBM 영어 공식 지원</p>
        </div>
      </div>
    `;

    const speedInput = document.getElementById('setting-tts-speed');
    speedInput.oninput = (e) => {
      const speed = parseFloat(e.target.value);
      settings.ttsSpeed = speed;
      storage.saveSettings(settings);
      tts.setRate(speed);
    };

    const accentSelect = document.getElementById('setting-tts-accent');
    accentSelect.onchange = (e) => {
      const accent = e.target.value;
      settings.ttsAccent = accent;
      storage.saveSettings(settings);
      tts.setLang(accent);
    };

    document.getElementById('btn-test-tts').onclick = () => {
      tts.speak('Welcome to VocaQuest. Enhance your English vocabulary effortlessly!');
    };
  }
}

// 앱 실행 인스턴스
document.addEventListener('DOMContentLoaded', () => {
  window.app = new App();
});
