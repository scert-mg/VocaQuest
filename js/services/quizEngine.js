// 퀴즈 및 플래시카드 학습 엔진 (4지선다, 스펠링, 예문 빈칸, 간격반복)

export class QuizEngine {
  constructor(wordPool = []) {
    this.wordPool = wordPool.length > 0 ? [...wordPool] : [];
  }

  setWordPool(words) {
    this.wordPool = [...words];
  }

  // 배열 무작위 셔플
  shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // 1. 4지선다 퀴즈 생성
  generateMultipleChoiceQuiz(count = 10, mode = 'wordToMeaning') {
    if (this.wordPool.length === 0) return [];

    const shuffled = this.shuffle(this.wordPool);
    const quizItems = [];
    const targetCount = Math.min(count, shuffled.length);

    for (let i = 0; i < targetCount; i++) {
      const currentWord = shuffled[i];
      
      // 오답 보기 3개 무작위 추출
      const otherWords = this.wordPool.filter(w => w.word !== currentWord.word);
      const wrongChoices = this.shuffle(otherWords).slice(0, 3);

      if (mode === 'wordToMeaning') {
        // 영단어 제시 -> 한글 뜻 맞히기
        const options = this.shuffle([
          { text: currentWord.meaning, isCorrect: true },
          ...wrongChoices.map(w => ({ text: w.meaning, isCorrect: false }))
        ]);

        quizItems.push({
          id: `quiz_mc_${i}`,
          type: 'multipleChoice',
          prompt: currentWord.word,
          phonetic: currentWord.phonetic,
          pos: currentWord.pos,
          example: currentWord.example,
          exampleKo: currentWord.exampleKo,
          correctAnswer: currentWord.meaning,
          options: options,
          wordObj: currentWord
        });
      } else {
        // 한글 뜻 제시 -> 영단어 맞히기
        const options = this.shuffle([
          { text: currentWord.word, isCorrect: true },
          ...wrongChoices.map(w => ({ text: w.word, isCorrect: false }))
        ]);

        quizItems.push({
          id: `quiz_mc_rev_${i}`,
          type: 'multipleChoice',
          prompt: currentWord.meaning,
          pos: currentWord.pos,
          example: currentWord.example,
          exampleKo: currentWord.exampleKo,
          correctAnswer: currentWord.word,
          options: options,
          wordObj: currentWord
        });
      }
    }

    return quizItems;
  }

  // 2. 스펠링 / 철자 쓰기 퀴즈 생성
  generateSpellingQuiz(count = 10) {
    if (this.wordPool.length === 0) return [];

    const shuffled = this.shuffle(this.wordPool);
    const targetCount = Math.min(count, shuffled.length);
    const quizItems = [];

    for (let i = 0; i < targetCount; i++) {
      const currentWord = shuffled[i];
      // 힌트: 첫 글자와 마지막 글자만 노출하고 중간은 언더스코어(_)
      const wordLen = currentWord.word.length;
      let hintMask = '';
      if (wordLen <= 3) {
        hintMask = currentWord.word[0] + ' _'.repeat(wordLen - 1);
      } else {
        hintMask = currentWord.word[0] + ' _'.repeat(wordLen - 2) + ' ' + currentWord.word[wordLen - 1];
      }

      quizItems.push({
        id: `quiz_sp_${i}`,
        type: 'spelling',
        promptMeaning: currentWord.meaning,
        targetWord: currentWord.word.toLowerCase(),
        phonetic: currentWord.phonetic,
        pos: currentWord.pos,
        hintMask: hintMask,
        example: currentWord.example,
        exampleKo: currentWord.exampleKo,
        wordObj: currentWord
      });
    }

    return quizItems;
  }

  // 3. 예문 빈칸 채우기 퀴즈 생성
  generateSentenceClozeQuiz(count = 10) {
    // 예문이 있는 단어만 필터링
    const wordsWithExamples = this.wordPool.filter(w => w.example && w.example.trim() !== '');
    if (wordsWithExamples.length === 0) {
      return this.generateMultipleChoiceQuiz(count);
    }

    const shuffled = this.shuffle(wordsWithExamples);
    const targetCount = Math.min(count, shuffled.length);
    const quizItems = [];

    for (let i = 0; i < targetCount; i++) {
      const currentWord = shuffled[i];
      const regex = new RegExp(`\\b${currentWord.word}\\b`, 'i');
      const clozeSentence = currentWord.example.replace(regex, '__________');

      // 오답 보기 3개
      const otherWords = this.wordPool.filter(w => w.word !== currentWord.word);
      const wrongChoices = this.shuffle(otherWords).slice(0, 3);
      const options = this.shuffle([
        { text: currentWord.word, isCorrect: true },
        ...wrongChoices.map(w => ({ text: w.word, isCorrect: false }))
      ]);

      quizItems.push({
        id: `quiz_cloze_${i}`,
        type: 'cloze',
        promptSentence: clozeSentence,
        sentenceKo: currentWord.exampleKo,
        meaning: currentWord.meaning,
        correctAnswer: currentWord.word,
        options: options,
        wordObj: currentWord
      });
    }

    return quizItems;
  }

  // 4. 플래시카드 간격 반복 덱 생성
  generateFlashcardDeck() {
    return this.shuffle(this.wordPool);
  }
}
