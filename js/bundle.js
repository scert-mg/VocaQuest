// VocaQuest - 2022 개정 YBM 고등 영어 1·2학년 전체 어휘 & 지문 분석 & 스마트 학습 올인원 번들
(function() {
  'use strict';

  // =========================================================================
  // 1. 기본 필수 영한 어휘 사전 (지문/파일 분석 시 즉시 매칭용)
  // =========================================================================
  const ESSENTIAL_DICT_KO = {
  "abacus": { meaning: "주판", pos: "n.", phonetic: "/ˈæbəkəs/", example: "Calculate math using an ancient abacus." },
  "abandon": { meaning: "버리다, 포기하다", pos: "v.", phonetic: "/əˈbændən/", example: "Never abandon your dreams." },
  "abandonment": { meaning: "유기, 포기, 버림", pos: "n.", phonetic: "/əˈbændənmənt/", example: "Emotional trauma caused by early abandonment." },
  "abbreviate": { meaning: "축약하다, 줄여 쓰다", pos: "v.", phonetic: "/əˈbriːvieɪt/", example: "Abbreviate long phrases for convenience." },
  "abbreviation": { meaning: "축약형, 약어", pos: "n.", phonetic: "/əˌbriːviˈeɪʃn/", example: "USA is the abbreviation for United States of America." },
  "abdomen": { meaning: "복부, 배", pos: "n.", phonetic: "/ˈæbdəmən/", example: "Exercise strengthens deep abdomen muscles." },
  "abduct": { meaning: "납치하다, 유괴하다", pos: "v.", phonetic: "/æbˈdʌkt/", example: "Police rescued the abducted child safely." },
  "abduction": { meaning: "유괴, 납치", pos: "n.", phonetic: "/æbˈdʌkʃn/", example: "Investigate the kidnapping and abduction case." },
  "abide": { meaning: "준수하다, 머무르다", pos: "v.", phonetic: "/əˈbaɪd/", example: "Abide by school safety rules." },
  "ability": { meaning: "능력, 재능", pos: "n.", phonetic: "/əˈbɪləti/", example: "Develop strong language problem-solving abilities." },
  "abnormal": { meaning: "비정상적인, 이상한", pos: "a.", phonetic: "/æbˈnɔːrml/", example: "Doctors detected abnormal heart rhythm." },
  "abolish": { meaning: "폐지하다, 없애다", pos: "v.", phonetic: "/əˈbɑːlɪʃ/", example: "Lincoln abolished slavery in America." },
  "abolition": { meaning: "폐지, 근절", pos: "n.", phonetic: "/ˌæbəˈlɪʃn/", example: "Campaign for the abolition of plastic waste." },
  "abroad": { meaning: "해외에, 외국으로", pos: "ad.", phonetic: "/əˈbrɔːd/", example: "She studied abroad for two years." },
  "abrupt": { meaning: "갑작스러운, 퉁명스러운", pos: "a.", phonetic: "/əˈbrʌpt/", example: "An abrupt change in temperature." },
  "abscess": { meaning: "종기, 농양", pos: "n.", phonetic: "/ˈæbses/", example: "The dentist treated the painful tooth abscess." },
  "abscissa": { meaning: "가로좌표, 횡좌표", pos: "n.", phonetic: "/æbˈsɪsə/", example: "Plot values on the abscissa horizontal axis." },
  "absent": { meaning: "결석한, 부재의", pos: "a.", phonetic: "/ˈæbsənt/", example: "He was absent from class yesterday." },
  "absentee": { meaning: "결석자, 부재자", pos: "n.", phonetic: "/ˌæbsənˈtiː/", example: "Count the number of classroom absentees." },
  "absenteeism": { meaning: "만성 결석, 잦은 결근", pos: "n.", phonetic: "/ˌæbsənˈtiːɪzəm/", example: "School counseling reduces student absenteeism." },
  "absolute": { meaning: "절대적인, 완전한", pos: "a.", phonetic: "/ˈæbsəluːt/", example: "Clean water is an absolute necessity." },
  "absorb": { meaning: "흡수하다, 열중시키다", pos: "v.", phonetic: "/əbˈzɔːrb/", example: "Sponges absorb liquid quickly." },
  "absorption": { meaning: "흡수, 몰입, 전념", pos: "n.", phonetic: "/əbˈzɔːrpʃn/", example: "Vitamin D aids calcium absorption in bones." },
  "abstract": { meaning: "추상적인; 발췌, 초록", pos: "a./n.", phonetic: "/ˈæbstrækt/", example: "Understand abstract scientific concepts." },
  "abstraction": { meaning: "추상화, 멍함", pos: "n.", phonetic: "/æbˈstrækʃn/", example: "Mathematical modeling requires high abstraction." },
  "absurd": { meaning: "터무니없는, 불합리한", pos: "a.", phonetic: "/əbˈsɜːrd/", example: "That rumor is completely absurd." },
  "absurdity": { meaning: "부조리, 어리석음", pos: "n.", phonetic: "/əbˈsɜːrdəti/", example: "Realize the total absurdity of cheating." },
  "abundance": { meaning: "풍부, 다량", pos: "n.", phonetic: "/əˈbʌndəns/", example: "Nature provides an abundance of resources." },
  "abundant": { meaning: "풍부한, 넘치는", pos: "a.", phonetic: "/əˈbʌndənt/", example: "Fresh fruits are abundant in autumn." },
  "abuse": { meaning: "남용하다, 학대하다; 남용", pos: "v./n.", phonetic: "/əˈbjuːs/", example: "Prevent animal abuse and neglect." },
  "abusive": { meaning: "모욕적인, 학대하는", pos: "a.", phonetic: "/əˈbjuːsɪv/", example: "Never use abusive or insulting language." },
  "academic": { meaning: "학업의, 학술적인", pos: "a.", phonetic: "/ˌækəˈdemɪk/", example: "Strive for excellent academic achievements." },
  "academy": { meaning: "학원, 전문학교, 학술원", pos: "n.", phonetic: "/əˈkædəmi/", example: "Attend the international language academy." },
  "accelerate": { meaning: "가속하다, 촉진하다", pos: "v.", phonetic: "/əkˈseləreɪt/", example: "Technological innovations accelerate learning." },
  "acceleration": { meaning: "가속, 가속도", pos: "n.", phonetic: "/əkˌseləˈreɪʃn/", example: "Calculate physical acceleration in physics." },
  "accent": { meaning: "악센트, 말씨, 강조", pos: "n.", phonetic: "/ˈæksent/", example: "Speak English with clear native accent." },
  "accentuate": { meaning: "강조하다, 두드러지게 하다", pos: "v.", phonetic: "/əkˈsentʃueɪt/", example: "Accentuate key terms with yellow highlighter." },
  "accept": { meaning: "받아들이다, 수락하다", pos: "v.", phonetic: "/əkˈsept/", example: "Please accept my sincere apology." },
  "access": { meaning: "접근, 이용; 접근하다", pos: "n./v.", phonetic: "/ˈækses/", example: "Students have access to the library." },
  "accessible": { meaning: "접근하기 쉬운, 이해하기 쉬운", pos: "a.", phonetic: "/əkˈsesəbl/", example: "Make public libraries accessible to everyone." },
  "accessory": { meaning: "장신구, 부속품", pos: "n.", phonetic: "/əkˈsesəri/", example: "Wear stylish fashion accessories." },
  "accident": { meaning: "사고, 우연", pos: "n.", phonetic: "/ˈæksɪdənt/", example: "Drive carefully to avoid accidents." },
  "acclaim": { meaning: "칭송하다, 환호하다; 환호", pos: "v./n.", phonetic: "/əˈkleɪm/", example: "The novel won universal critical acclaim." },
  "acclimate": { meaning: "적응하다, 순응하다", pos: "v.", phonetic: "/ˈækləmeɪt/", example: "Acclimate to high mountain air." },
  "accolade": { meaning: "포상, 칭찬, 영예", pos: "n.", phonetic: "/ˈækəleɪd/", example: "Receive highest academic accolades." },
  "accommodate": { meaning: "수용하다, 편의를 도모하다", pos: "v.", phonetic: "/əˈkɑːmədeɪt/", example: "The auditorium accommodates 500 students." },
  "accommodation": { meaning: "숙박 시설, 편의", pos: "n.", phonetic: "/əˌkɑːməˈdeɪʃn/", example: "Book cozy travel accommodations." },
  "accompaniment": { meaning: "반주, 부속물", pos: "n.", phonetic: "/əˈkʌmpnimənt/", example: "Sing with beautiful piano accompaniment." },
  "accompany": { meaning: "동행하다, 수반하다", pos: "v.", phonetic: "/əˈkʌmpəni/", example: "Children must be accompanied by adults." },
  "accomplish": { meaning: "성취하다, 완수하다", pos: "v.", phonetic: "/əˈkɑːmplɪʃ/", example: "Accomplish all your daily study goals." },
  "accomplishment": { meaning: "업적, 성취, 성과", pos: "n.", phonetic: "/əˈkɑːmplɪʃmənt/", example: "Winning first place was a great accomplishment." },
  "accord": { meaning: "일치하다, 부여하다; 합의", pos: "v./n.", phonetic: "/əˈkɔːrd/", example: "Sign a peaceful international accord." },
  "accordance": { meaning: "일치, 조화", pos: "n.", phonetic: "/əˈkɔːrdns/", example: "Act in strict accordance with rules." },
  "accordant": { meaning: "일치하는, 부합하는", pos: "a.", phonetic: "/əˈkɔːrdnt/", example: "Actions accordant with noble values." },
  "account": { meaning: "계좌, 설명; 설명하다", pos: "n./v.", phonetic: "/əˈkaʊnt/", example: "Open a new bank account." },
  "accountant": { meaning: "회계사", pos: "n.", phonetic: "/əˈkaʊntənt/", example: "The certified accountant managed tax files." },
  "accounting": { meaning: "회계, 경리", pos: "n.", phonetic: "/əˈkaʊntɪŋ/", example: "Study financial accounting at college." },
  "accumulate": { meaning: "축적하다, 모으다", pos: "v.", phonetic: "/əˈkjuːmjəleɪt/", example: "Accumulate vocabulary through daily practice." },
  "accumulation": { meaning: "축적, 누적", pos: "n.", phonetic: "/əˌkjuːmjəˈleɪʃn/", example: "The accumulation of scientific knowledge." },
  "accuracy": { meaning: "정확성, 정밀도", pos: "n.", phonetic: "/ˈækjərəsi/", example: "Check your grammar for utmost accuracy." },
  "accurate": { meaning: "정확한, 정밀한", pos: "a.", phonetic: "/ˈækjərət/", example: "Provide accurate information on the form." },
  "accusation": { meaning: "고발, 비난, 혐의", pos: "n.", phonetic: "/ˌækjuˈzeɪʃn/", example: "False accusations hurt innocent people." },
  "accuse": { meaning: "고발하다, 비난하다", pos: "v.", phonetic: "/əˈkjuːz/", example: "Never accuse others without evidence." },
  "accustom": { meaning: "익숙하게 하다", pos: "v.", phonetic: "/əˈkʌstəm/", example: "Accustom yourself to waking up early." },
  "achieve": { meaning: "성취하다, 획득하다", pos: "v.", phonetic: "/əˈtʃiːv/", example: "You can achieve anything with practice." },
  "acknowledge": { meaning: "인정하다, 감사를 표하다", pos: "v.", phonetic: "/əkˈnɑːlɪdʒ/", example: "Acknowledge receipt of the email." },
  "acoustic": { meaning: "음향의, 청각의", pos: "a.", phonetic: "/əˈkuːstɪk/", example: "Enjoy gentle acoustic guitar music." },
  "acquaint": { meaning: "익히 알게 하다, 숙지시키다", pos: "v.", phonetic: "/əˈkweɪnt/", example: "Acquaint yourself with modern digital tools." },
  "acquaintance": { meaning: "아는 사람, 친분", pos: "n.", phonetic: "/əˈkweɪntəns/", example: "She is a casual study acquaintance." },
  "acquiesce": { meaning: "묵인하다, 순종하다", pos: "v.", phonetic: "/ˌækwiˈes/", example: "Acquiesce to the teacher's decision." },
  "acquire": { meaning: "습득하다, 얻다", pos: "v.", phonetic: "/əˈkwaɪər/", example: "Acquire new vocabulary every day." },
  "acquisition": { meaning: "습득, 획득", pos: "n.", phonetic: "/ˌækwɪˈzɪʃn/", example: "Second language acquisition theories." },
  "acquit": { meaning: "무죄를 선고하다, 석방하다", pos: "v.", phonetic: "/əˈkwɪt/", example: "The jury acquitted the innocent defendant." },
  "acre": { meaning: "에이커 (약 1,224평)", pos: "n.", phonetic: "/ˈeɪkər/", example: "A farm spanning twenty fertile acres." },
  "acronym": { meaning: "두문자어, 머리글자 약어", pos: "n.", phonetic: "/ˈækrənɪm/", example: "NASA is an acronym for Space Administration." },
  "action": { meaning: "행동, 조치, 동작, 작용", pos: "n.", phonetic: "/ˈækʃn/", example: "Take immediate action to resolve issues." },
  "activate": { meaning: "활성화하다, 작동시키다", pos: "v.", phonetic: "/ˈæktɪveɪt/", example: "Activate your vocabulary memory muscles." },
  "activation": { meaning: "활성화, 작동", pos: "n.", phonetic: "/ˌæktɪˈveɪʃn/", example: "The rapid activation of neural pathways." },
  "active": { meaning: "활동적인, 적극적인", pos: "a.", phonetic: "/ˈæktɪv/", example: "Stay active by exercising regularly." },
  "actor": { meaning: "배우, 연기자", pos: "n.", phonetic: "/ˈæktər/", example: "The actor delivered a passionate speech." },
  "actress": { meaning: "여배우", pos: "n.", phonetic: "/ˈæktrəs/", example: "The famous actress won prestigious awards." },
  "acumen": { meaning: "통찰력, 혜안", pos: "n.", phonetic: "/ˈækjəmən/", example: "Sharp business and academic acumen." },
  "acute": { meaning: "급성의, 예리한, 격심한", pos: "a.", phonetic: "/əˈkjuːt/", example: "An acute angle is less than ninety degrees." },
  "adage": { meaning: "격언, 속담", pos: "n.", phonetic: "/ˈædɪdʒ/", example: "'Practice makes perfect' is a true adage." },
  "adapt": { meaning: "적응하다, 맞추다", pos: "v.", phonetic: "/əˈdæpt/", example: "Animals adapt to climate change." },
  "adaptable": { meaning: "적응력 있는, 융통성 있는", pos: "a.", phonetic: "/əˈdæptəbl/", example: "Be adaptable to new learning environments." },
  "adaptation": { meaning: "적응, 각색, 개작", pos: "n.", phonetic: "/ˌædæpˈteɪʃn/", example: "Biological adaptation to harsh deserts." },
  "addict": { meaning: "중독자; 중독되게 하다", pos: "n./v.", phonetic: "/ˈædɪkt/", example: "Do not become a smartphone addict." },
  "addiction": { meaning: "중독, 탐닉", pos: "n.", phonetic: "/əˈdɪkʃn/", example: "Overcome screen addiction with outdoor sports." },
  "addition": { meaning: "추가, 덧셈", pos: "n.", phonetic: "/əˈdɪʃn/", example: "In addition to English, he speaks French." },
  "additive": { meaning: "첨가물; 부가적인", pos: "n./a.", phonetic: "/ˈædətɪv/", example: "Avoid artificial chemical food additives." },
  "address": { meaning: "주소, 연설; 연설하다", pos: "n./v.", phonetic: "/ˈædres/", example: "Write your home address on the envelope." },
  "adequacy": { meaning: "적절성, 타당성", pos: "n.", phonetic: "/ˈædɪkwəsi/", example: "Evaluate the adequacy of study resources." },
  "adequate": { meaning: "적절한, 충분한", pos: "a.", phonetic: "/ˈædɪkwət/", example: "Get adequate sleep before examinations." },
  "adhere": { meaning: "들러붙다, 고수하다", pos: "v.", phonetic: "/ədˈhɪr/", example: "Adhere to your daily study routine." },
  "adherence": { meaning: "고수, 충실", pos: "n.", phonetic: "/ədˈhɪrəns/", example: "Strict adherence to lab safety guidelines." },
  "adhesive": { meaning: "접착제; 점착성의", pos: "n./a.", phonetic: "/ədˈhiːsɪv/", example: "Use strong adhesive tape on packages." },
  "adjacent": { meaning: "인접한, 이웃한", pos: "a.", phonetic: "/əˈdʒeɪsnt/", example: "The library is adjacent to the science hall." },
  "adjective": { meaning: "형용사", pos: "n.", phonetic: "/ˈædʒɪktɪv/", example: "Adjectives describe nouns vividly." },
  "adjoin": { meaning: "인접하다, 결합하다", pos: "v.", phonetic: "/əˈdʒɔɪn/", example: "The classroom adjoins the computer lab." },
  "adjourn": { meaning: "휴회하다, 연기하다", pos: "v.", phonetic: "/əˈdʒɜːrn/", example: "The committee adjourned until Monday." },
  "adjust": { meaning: "조정하다, 적응하다", pos: "v.", phonetic: "/əˈdʒʌst/", example: "Adjust study habits to fit high school." },
  "adjustment": { meaning: "조정, 적응", pos: "n.", phonetic: "/əˈdʒʌstmənt/", example: "Make necessary schedule adjustments." },
  "administer": { meaning: "관리하다, 집행하다", pos: "v.", phonetic: "/ədˈmɪnɪstər/", example: "Administer the vocabulary quiz fairly." },
  "administration": { meaning: "행정, 관리, 정부", pos: "n.", phonetic: "/ədˌmɪnɪˈstreɪʃn/", example: "School administration supports students." },
  "administrator": { meaning: "관리자, 행정관", pos: "n.", phonetic: "/ədˈmɪnɪstreɪtər/", example: "Contact the system administrator for help." },
  "admirable": { meaning: "존경할 만한, 훌륭한", pos: "a.", phonetic: "/ˈædmərəbl/", example: "Her perseverance is truly admirable." },
  "admiration": { meaning: "감탄, 존경", pos: "n.", phonetic: "/ˌædməˈreɪʃn/", example: "Express deep admiration for scientists." },
  "admire": { meaning: "존경하다, 감탄하다", pos: "v.", phonetic: "/ədˈmaɪər/", example: "I admire dedicated educators." },
  "admission": { meaning: "입학, 입장, 인정", pos: "n.", phonetic: "/ədˈmɪʃn/", example: "University admission requirements." },
  "admit": { meaning: "인정하다, 입장을 허락하다", pos: "v.", phonetic: "/ədˈmɪt/", example: "Admit your errors honestly." },
  "admittance": { meaning: "입장, 들어감", pos: "n.", phonetic: "/ədˈmɪtns/", example: "No admittance without official ID." },
  "adolescence": { meaning: "청소년기, 사춘기", pos: "n.", phonetic: "/ˌædəˈlesns/", example: "Adolescence is a vital time of growth." },
  "adolescent": { meaning: "청소년; 청소년기의", pos: "n./a.", phonetic: "/ˌædəˈlesnt/", example: "Adolescents build lifelong friendships." },
  "adopt": { meaning: "채택하다, 입양하다", pos: "v.", phonetic: "/əˈdɑːpt/", example: "Adopt efficient spaced repetition techniques." },
  "adoption": { meaning: "채택, 입양", pos: "n.", phonetic: "/əˈdɑːpʃn/", example: "The rapid adoption of educational AI." },
  "adore": { meaning: "아주 좋아하다, 흠모하다", pos: "v.", phonetic: "/əˈdɔːr/", example: "Children adore cute animal stories." },
  "adorn": { meaning: "장식하다, 꾸미다", pos: "v.", phonetic: "/əˈdɔːrn/", example: "Adorn the classroom with bright posters." },
  "adroit": { meaning: "솜씨 좋은, 능숙한", pos: "a.", phonetic: "/əˈdrɔɪt/", example: "Adroit at solving vocabulary puzzles." },
  "adult": { meaning: "성인, 어른; 성인의", pos: "n./a.", phonetic: "/ˈædʌlt/", example: "Tickets are ten dollars for adults." },
  "advance": { meaning: "진보, 전진; 나아가다", pos: "n./v.", phonetic: "/ədˈvæns/", example: "Advance in science helps humanity." },
  "advantage": { meaning: "이점, 유리한 점", pos: "n.", phonetic: "/ədˈvæntɪdʒ/", example: "Take advantage of this study opportunity." },
  "adventure": { meaning: "모험, 탐험", pos: "n.", phonetic: "/ədˈventʃər/", example: "Travel is an exciting adventure." },
  "adverb": { meaning: "부사", pos: "n.", phonetic: "/ˈædvɜːrb/", example: "Adverbs modify verbs, adjectives, and adverbs." },
  "adversary": { meaning: "적, 상대방", pos: "n.", phonetic: "/ˈædvərseri/", example: "Respect your opponent debate adversary." },
  "adverse": { meaning: "부정적인, 불리한", pos: "a.", phonetic: "/ədˈvɜːrs/", example: "Overcome adverse weather conditions." },
  "adversity": { meaning: "역경, 불운", pos: "n.", phonetic: "/ədˈvɜːrsəti/", example: "Adversity builds mental resilience." },
  "advertise": { meaning: "광고하다, 홍보하다", pos: "v.", phonetic: "/ˈædvərtaɪz/", example: "Advertise the upcoming charity concert." },
  "advertisement": { meaning: "광고, 홍보물", pos: "n.", phonetic: "/ˌædvərˈtaɪzmənt/", example: "A creative digital advertisement." },
  "advice": { meaning: "조언, 충고", pos: "n.", phonetic: "/ədˈvaɪs/", example: "Ask your teacher for advice." },
  "advise": { meaning: "조언하다, 권고하다", pos: "v.", phonetic: "/ədˈvaɪz/", example: "I advise you to review notes daily." },
  "advocate": { meaning: "지지하다, 옹호하다; 옹호자", pos: "v./n.", phonetic: "/ˈædvəkeɪt/", example: "Advocate for educational equality." },
  "aerial": { meaning: "공중의, 항공의; 안테나", pos: "a./n.", phonetic: "/ˈeriəl/", example: "An aerial drone photograph of Seoul." },
  "aesthetic": { meaning: "미적인, 심미적인; 미학", pos: "a./n.", phonetic: "/esˈθetɪk/", example: "Appreciate aesthetic artistic values." },
  "aesthetician": { meaning: "미학자, 피부미용사", pos: "n.", phonetic: "/ˌesθəˈtɪʃn/", example: "The aesthetician creates harmony." },
  "affable": { meaning: "상냥한, 사근사근한", pos: "a.", phonetic: "/ˈæfəbl/", example: "An affable and approachable teacher." },
  "affect": { meaning: "영향을 미치다", pos: "v.", phonetic: "/əˈfekt/", example: "Lack of sleep affects memory." },
  "affection": { meaning: "애정, 호의, 사랑", pos: "n.", phonetic: "/əˈfekʃn/", example: "Treat pets with gentle affection." },
  "affectionate": { meaning: "다정한, 애정 어린", pos: "a.", phonetic: "/əˈfekʃənət/", example: "An affectionate hug from parents." },
  "affirm": { meaning: "단언하다, 확언하다", pos: "v.", phonetic: "/əˈfɜːrm/", example: "Affirm your commitment to daily study." },
  "affirmation": { meaning: "확언, 긍정, 단언", pos: "n.", phonetic: "/ˌæfərˈmeɪʃn/", example: "Positive daily self-affirmations." },
  "affirmative": { meaning: "긍정의, 동의하는; 긍정문", pos: "a./n.", phonetic: "/əˈfɜːrmətɪv/", example: "Answer in the clear affirmative." },
  "afflict": { meaning: "괴롭히다, 고통을 주다", pos: "v.", phonetic: "/əˈflɪkt/", example: "Illnesses that afflict humanity." },
  "affluence": { meaning: "풍족, 부유, 풍요", pos: "n.", phonetic: "/ˈæfluəns/", example: "Spiritual richness is greater than affluence." },
  "affluent": { meaning: "부유한, 풍요로운", pos: "a.", phonetic: "/ˈæfluənt/", example: "Affluent nations support developing ones." },
  "afford": { meaning: "~할 여유가 있다, 제공하다", pos: "v.", phonetic: "/əˈfɔːrd/", example: "Can you afford thirty minutes for English?" },
  "affordable": { meaning: "알맞은, 감당할 수 있는", pos: "a.", phonetic: "/əˈfɔːrdəbl/", example: "Affordable and high-quality education." },
  "afraid": { meaning: "두려워하는, 걱정하는", pos: "a.", phonetic: "/əˈfreɪd/", example: "Don't be afraid to ask questions." },
  "afternoon": { meaning: "오후", pos: "n.", phonetic: "/ˌæftərˈnuːn/", example: "We play soccer on Sunday afternoon." },
  "ageless": { meaning: "영원한, 늙지 않는", pos: "a.", phonetic: "/ˈeɪdʒləs/", example: "Ageless wisdom from classical literature." },
  "agency": { meaning: "대행사, 기관, 대리점", pos: "n.", phonetic: "/ˈeɪdʒənsi/", example: "The international environmental agency." },
  "agenda": { meaning: "의제, 안건, 일정", pos: "n.", phonetic: "/əˈdʒendə/", example: "The committee set a clear agenda." },
  "agent": { meaning: "대리인, 중개인, 요원", pos: "n.", phonetic: "/ˈeɪdʒənt/", example: "A travel agent helped book the trip." },
  "aggravate": { meaning: "악화시키다, 짜증나게 하다", pos: "v.", phonetic: "/ˈæɡrəveɪt/", example: "Stress aggravates health problems." },
  "aggregate": { meaning: "합계, 총액; 모으다", pos: "n./v.", phonetic: "/ˈæɡrɪɡət/", example: "Calculate aggregate student test scores." },
  "aggression": { meaning: "공격성, 침략", pos: "n.", phonetic: "/əˈɡreʃn/", example: "Channel teenage energy away from aggression." },
  "aggressive": { meaning: "공격적인, 적극적인", pos: "a.", phonetic: "/əˈɡresɪv/", example: "Take an aggressive proactive study plan." },
  "agile": { meaning: "민첩한, 날렵한", pos: "a.", phonetic: "/ˈædʒl/", example: "Monkeys are agile tree climbers." },
  "agility": { meaning: "민첩성, 명민함", pos: "n.", phonetic: "/əˈdʒɪləti/", example: "Mental agility helps solve complex math." },
  "agony": { meaning: "극심한 고통, 번민", pos: "n.", phonetic: "/ˈæɡəni/", example: "Relieve patient physical agony." },
  "agree": { meaning: "동의하다, 일치하다", pos: "v.", phonetic: "/əˈɡriː/", example: "I agree with your suggestion." },
  "agreeable": { meaning: "유쾌한, 기분 좋은, 동의하는", pos: "a.", phonetic: "/əˈɡriːəbl/", example: "An agreeable and cheerful personality." },
  "agreement": { meaning: "합의, 동의, 협정", pos: "n.", phonetic: "/əˈɡriːmənt/", example: "Reach mutual classroom agreement." },
  "agriculture": { meaning: "농업, 농경", pos: "n.", phonetic: "/ˈæɡrɪkʌltʃər/", example: "Modern sustainable green agriculture." },
  "ahead": { meaning: "앞서, 앞에, 미리", pos: "ad.", phonetic: "/əˈhed/", example: "Look ahead to your future." },
  "aim": { meaning: "목표하다; 겨냥, 목적", pos: "v./n.", phonetic: "/eɪm/", example: "Aim high and work hard." },
  "aircraft": { meaning: "항공기, 비행기", pos: "n.", phonetic: "/ˈerkræft/", example: "Commercial aircraft fly across continents." },
  "airline": { meaning: "항공사", pos: "n.", phonetic: "/ˈerlaɪn/", example: "Book tickets with the national airline." },
  "airport": { meaning: "공항", pos: "n.", phonetic: "/ˈerpɔːrt/", example: "Arrive at the airport two hours early." },
  "alacrity": { meaning: "민첩함, 활발함", pos: "n.", phonetic: "/əˈlækrəti/", example: "Answer quiz questions with alacrity." },
  "alarm": { meaning: "경보, 자명종; 불안하게 하다", pos: "n./v.", phonetic: "/əˈlɑːrm/", example: "The morning alarm rings at 6:30." },
  "album": { meaning: "앨범, 사진첩, 음반", pos: "n.", phonetic: "/ˈælbəm/", example: "Look through old family photo albums." },
  "alert": { meaning: "경고; 기민한; 경고하다", pos: "n./a./v.", phonetic: "/əˈlɜːrt/", example: "Stay alert during the exam." },
  "algebra": { meaning: "대수학", pos: "n.", phonetic: "/ˈældʒɪbrə/", example: "Learn quadratic equations in algebra." },
  "alien": { meaning: "외계의, 이질적인; 외계인", pos: "a./n.", phonetic: "/ˈeɪliən/", example: "Explore foreign alien planets in sci-fi." },
  "alike": { meaning: "비슷한; 똑같이", pos: "a./ad.", phonetic: "/əˈlaɪk/", example: "Teachers and students alike celebrated." },
  "aliment": { meaning: "영양물, 음식", pos: "n.", phonetic: "/ˈæləmənt/", example: "Healthy aliment for mind and body." },
  "alive": { meaning: "살아있는, 생생한", pos: "a.", phonetic: "/əˈlaɪv/", example: "Keep your curiosity alive." },
  "alleviate": { meaning: "완화하다, 경감하다", pos: "v.", phonetic: "/əˈliːvieɪt/", example: "Warm tea alleviates sore throats." },
  "alliance": { meaning: "동맹, 연합", pos: "n.", phonetic: "/əˈlaɪəns/", example: "An educational global alliance." },
  "allocate": { meaning: "할당하다, 배분하다", pos: "v.", phonetic: "/ˈæləkeɪt/", example: "Allocate an hour each day for reading." },
  "allocation": { meaning: "할당, 배분", pos: "n.", phonetic: "/ˌæləˈkeɪʃn/", example: "Fair resource allocation in schools." },
  "allot": { meaning: "할당하다, 배당하다", pos: "v.", phonetic: "/əˈlɑːt/", example: "Allot twenty minutes per quiz section." },
  "allow": { meaning: "허락하다, 인정하다", pos: "v.", phonetic: "/əˈlaʊ/", example: "Teachers allow students to ask questions." },
  "allowance": { meaning: "용돈, 허용량", pos: "n.", phonetic: "/əˈlaʊəns/", example: "Manage monthly pocket money allowance." },
  "alloy": { meaning: "합금; 합금하다", pos: "n./v.", phonetic: "/ˈælɔɪ/", example: "Bronze is a sturdy copper alloy." },
  "allure": { meaning: "매혹하다, 유혹하다; 매력", pos: "v./n.", phonetic: "/əˈlʊr/", example: "The timeless allure of classical music." },
  "alluvial": { meaning: "충적의, 충적토의", pos: "a.", phonetic: "/əˈluːviəl/", example: "Fertile alluvial river plains." },
  "ally": { meaning: "동맹국, 협력자; 동맹을 맺다", pos: "n./v.", phonetic: "/ˈælaɪ/", example: "Books are your faithful lifelong allies." },
  "almost": { meaning: "거의, 하마터면", pos: "ad.", phonetic: "/ˈɔːlmoʊst/", example: "Homework is almost finished." },
  "alone": { meaning: "혼자의, 홀로", pos: "a./ad.", phonetic: "/əˈloʊn/", example: "He likes walking alone in the park." },
  "alphabet": { meaning: "알파벳, 자모", pos: "n.", phonetic: "/ˈælfəbet/", example: "The English alphabet has 26 letters." },
  "already": { meaning: "이미, 벌써", pos: "ad.", phonetic: "/ɔːlˈredi/", example: "I have already eaten lunch." },
  "alter": { meaning: "바꾸다, 변형하다", pos: "v.", phonetic: "/ˈɔːltər/", example: "Alter your daily schedule for efficiency." },
  "alteration": { meaning: "변화, 개조", pos: "n.", phonetic: "/ˌɔːltəˈreɪʃn/", example: "Minor alterations to the essay draft." },
  "alternate": { meaning: "번갈아 일어나다; 교대의", pos: "v./a.", phonetic: "/ˈɔːltərneɪt/", example: "Alternate between study and rest." },
  "alternative": { meaning: "대안, 대체물; 대안의", pos: "n./a.", phonetic: "/ɔːlˈtɜːrnətɪv/", example: "Solar energy is a clean alternative." },
  "altitude": { meaning: "고도, 높이", pos: "n.", phonetic: "/ˈæltɪtuːd/", example: "Airplanes cruise at high altitudes." },
  "altogether": { meaning: "완전히, 전적으로, 모두 합쳐", pos: "ad.", phonetic: "/ˌɔːltəˈɡeðər/", example: "Stop procrastination altogether." },
  "altruism": { meaning: "이타주의, 이타심", pos: "n.", phonetic: "/ˈæltruɪzəm/", example: "Volunteers show inspiring altruism." },
  "always": { meaning: "항상, 언제나", pos: "ad.", phonetic: "/ˈɔːlweɪz/", example: "Always wash your hands before eating." },
  "amateur": { meaning: "아마추어, 비전문가", pos: "n./a.", phonetic: "/ˈæmətər/", example: "Amateur photography exhibition." },
  "amaze": { meaning: "놀라게 하다", pos: "v.", phonetic: "/əˈmeɪz/", example: "Her quick progress amazed the teacher." },
  "amazing": { meaning: "놀라운, 대단한", pos: "a.", phonetic: "/əˈmeɪzɪŋ/", example: "An amazing breakthrough in science." },
  "ambassador": { meaning: "대사, 사절", pos: "n.", phonetic: "/æmˈbæsədər/", example: "The Korean ambassador to England." },
  "amber": { meaning: "호박(보석), 황갈색", pos: "n./a.", phonetic: "/ˈæmbər/", example: "Amber traffic warning light." },
  "ambience": { meaning: "분위기, 환경", pos: "n.", phonetic: "/ˈæmbiəns/", example: "A peaceful library study ambience." },
  "ambient": { meaning: "주변의, 은은한", pos: "a.", phonetic: "/ˈæmbiənt/", example: "Gentle ambient study music." },
  "ambiguity": { meaning: "모호함, 다의성", pos: "n.", phonetic: "/ˌæmbɪˈɡjuːəti/", example: "Clear writing removes ambiguity." },
  "ambiguous": { meaning: "모호한, 두 가지 뜻으로 해석되는", pos: "a.", phonetic: "/æmˈbɪɡjuəs/", example: "Avoid ambiguous sentence phrasing." },
  "ambition": { meaning: "야망, 포부, 열망", pos: "n.", phonetic: "/æmˈbɪʃn/", example: "Harbor high academic ambitions." },
  "ambitious": { meaning: "야심 있는, 열망하는", pos: "a.", phonetic: "/æmˈbɪʃəs/", example: "An ambitious study timetable." },
  "ambulance": { meaning: "구급차", pos: "n.", phonetic: "/ˈæmbjələns/", example: "The ambulance rushed to the hospital." },
  "ameliorate": { meaning: "개선하다, 완화하다", pos: "v.", phonetic: "/əˈmiːliəreɪt/", example: "Ameliorate study conditions for students." },
  "amend": { meaning: "수정하다, 개정하다", pos: "v.", phonetic: "/əˈmend/", example: "Amend the constitution legally." },
  "amendment": { meaning: "수정안, 개정", pos: "n.", phonetic: "/əˈmendmənt/", example: "Pass an educational policy amendment." },
  "amenity": { meaning: "생활 편의 시설", pos: "n.", phonetic: "/əˈmenəti/", example: "Modern campus student amenities." },
  "amiable": { meaning: "친절한, 상냥한", pos: "a.", phonetic: "/ˈeɪmiəbl/", example: "An amiable and welcoming smile." },
  "amity": { meaning: "우호, 친선", pos: "n.", phonetic: "/ˈæməti/", example: "International amity and cultural exchange." },
  "ample": { meaning: "충분한, 풍부한", pos: "a.", phonetic: "/ˈæmpl/", example: "Allow ample time for test preparation." },
  "amplify": { meaning: "증폭시키다, 확대하다", pos: "v.", phonetic: "/ˈæmplɪfaɪ/", example: "Loudspeakers amplify the sound." },
  "amuse": { meaning: "즐겁게 하다, 웃기다", pos: "v.", phonetic: "/əˈmjuːz/", example: "The cartoon amused the children." },
  "amusement": { meaning: "오락, 놀이, 즐거움", pos: "n.", phonetic: "/əˈmjuːzmənt/", example: "Ride roller coasters at the amusement park." },
  "analogy": { meaning: "유추, 유사점, 비유", pos: "n.", phonetic: "/əˈnælədʒi/", example: "Explain physics using an everyday analogy." },
  "analysis": { meaning: "분석, 분해, 검토", pos: "n.", phonetic: "/əˈnæləsɪs/", example: "A detailed analysis of test questions." },
  "analyze": { meaning: "분석하다", pos: "v.", phonetic: "/ˈænəlaɪz/", example: "Analyze the data carefully." },
  "ancestor": { meaning: "조상, 선조", pos: "n.", phonetic: "/ˈænsestər/", example: "Honor our historical ancestors." },
  "anchor": { meaning: "닻, 앵커, 고정하다", pos: "n./v.", phonetic: "/ˈæŋkər/", example: "Drop the ship anchor in harbor." },
  "ancient": { meaning: "고대의, 먼 옛날의", pos: "a.", phonetic: "/ˈeɪnʃənt/", example: "Explore ancient Greek civilization." },
  "anecdote": { meaning: "일화, 재미있는 이야기", pos: "n.", phonetic: "/ˈænɪkdoʊt/", example: "Share humorous historical anecdotes." },
  "angle": { meaning: "각도, 관점; 각을 잡다", pos: "n./v.", phonetic: "/ˈæŋɡl/", example: "Measure ninety-degree right angles." },
  "angry": { meaning: "화난, 성난", pos: "a.", phonetic: "/ˈæŋɡri/", example: "Why are you angry with me?" },
  "animal": { meaning: "동물, 짐승", pos: "n.", phonetic: "/ˈænɪml/", example: "Lions and tigers are wild animals." },
  "animate": { meaning: "생기를 불어넣다; 살아있는", pos: "v./a.", phonetic: "/ˈænɪmeɪt/", example: "Animate cartoon illustrations." },
  "animation": { meaning: "애니메이션, 만화영화, 생기", pos: "n.", phonetic: "/ˌænɪˈmeɪʃn/", example: "Watch captivating 3D animations." },
  "ankle": { meaning: "발목", pos: "n.", phonetic: "/ˈæŋkl/", example: "Do not twist your ankle while running." },
  "anniversary": { meaning: "기념일", pos: "n.", phonetic: "/ˌænɪˈvɜːrsəri/", example: "Celebrate the school founding anniversary." },
  "announce": { meaning: "발표하다, 알리다", pos: "v.", phonetic: "/əˈnaʊns/", example: "The teacher announced test results." },
  "announcement": { meaning: "공지, 발표", pos: "n.", phonetic: "/əˈnaʊnsmənt/", example: "Listen to the morning school announcement." },
  "annoy": { meaning: "짜증나게 하다, 귀찮게 하다", pos: "v.", phonetic: "/əˈnɔɪ/", example: "Loud noises annoy focused students." },
  "annual": { meaning: "매년의, 연례의; 연감", pos: "a./n.", phonetic: "/ˈænjuəl/", example: "The annual school science festival." },
  "anonymous": { meaning: "익명의, 작자 미상의", pos: "a.", phonetic: "/əˈnɑːnɪməs/", example: "An anonymous donation to the library." },
  "answer": { meaning: "답, 대답, 해결책; 답하다", pos: "n./v.", phonetic: "/ˈænsər/", example: "Provide a well-supported answer." },
  "antenna": { meaning: "안테나, 더듬이", pos: "n.", phonetic: "/ænˈtenə/", example: "Insects sense movement with antennas." },
  "anthem": { meaning: "국가(찬가), 성가", pos: "n.", phonetic: "/ˈænθəm/", example: "Sing the Korean national anthem." },
  "anticipate": { meaning: "예상하다, 기대하다", pos: "v.", phonetic: "/ænˈtɪsɪpeɪt/", example: "Anticipate exciting exam results." },
  "anticipation": { meaning: "기대, 예상", pos: "n.", phonetic: "/ænˌtɪsɪˈpeɪʃn/", example: "Smile in joyful anticipation." },
  "antique": { meaning: "골동품; 골동품의, 고풍의", pos: "n./a.", phonetic: "/ænˈtiːk/", example: "An antique wooden grandfather clock." },
  "antonym": { meaning: "반의어, 반대말", pos: "n.", phonetic: "/ˈæntənɪm/", example: "Hot is the antonym of cold." },
  "anxiety": { meaning: "불안, 걱정, 염려", pos: "n.", phonetic: "/æŋˈzaɪəti/", example: "Relieve test anxiety through deep breathing." },
  "anxious": { meaning: "불안한, 열망하는", pos: "a.", phonetic: "/ˈæŋkʃəs/", example: "Don't feel anxious before quizzes." },
  "apartment": { meaning: "아파트", pos: "n.", phonetic: "/əˈpɑːrtmənt/", example: "Live in a quiet apartment building." },
  "apex": { meaning: "꼭대기, 정점", pos: "n.", phonetic: "/ˈeɪpeks/", example: "Reach the apex of 3,000 words mastery!" },
  "aplomb": { meaning: "침착함, 태연자약", pos: "n.", phonetic: "/əˈplɑːm/", example: "Deliver your speech with poise and aplomb." },
  "apologize": { meaning: "사과하다, 사죄하다", pos: "v.", phonetic: "/əˈpɑːlədʒaɪz/", example: "Apologize sincerely when you make a mistake." },
  "apology": { meaning: "사과, 변명", pos: "n.", phonetic: "/əˈpɑːlədʒi/", example: "Offer a polite and sincere apology." },
  "app": { meaning: "응용 프로그램, 앱", pos: "n.", phonetic: "/æp/", example: "Download the study app on your phone." },
  "apparatus": { meaning: "장치, 기구, 조직", pos: "n.", phonetic: "/ˌæpəˈrætəs/", example: "Laboratory chemistry experiment apparatus." },
  "apparent": { meaning: "분명한, 겉보기의", pos: "a.", phonetic: "/əˈpærənt/", example: "His remarkable improvement was apparent." },
  "appeal": { meaning: "호소하다, 매력적이다; 호소", pos: "v./n.", phonetic: "/əˈpiːl/", example: "Appeal to students' natural curiosity." },
  "appendix": { meaning: "부록, 맹장", pos: "n.", phonetic: "/əˈpendɪks/", example: "Check vocabulary tables in the book appendix." },
  "appetite": { meaning: "식욕, 욕구", pos: "n.", phonetic: "/ˈæpɪtaɪt/", example: "Exercise stimulates a healthy appetite." },
  "applause": { meaning: "박수갈채, 칭찬", pos: "n.", phonetic: "/əˈplɔːz/", example: "Classmates burst into enthusiastic applause." },
  "apple": { meaning: "사과", pos: "n.", phonetic: "/ˈæpl/", example: "An apple a day keeps the doctor away." },
  "appliance": { meaning: "가전제품, 기기", pos: "n.", phonetic: "/əˈplaɪəns/", example: "Energy-saving home electric appliances." },
  "applicable": { meaning: "적용 가능한, 해당하는", pos: "a.", phonetic: "/ˈæplɪkəbl/", example: "Rules applicable to all test takers." },
  "applicant": { meaning: "지원자, 신청자", pos: "n.", phonetic: "/ˈæplɪkənt/", example: "University scholarship applicants." },
  "application": { meaning: "적용, 신청서, 응용프로그램", pos: "n.", phonetic: "/ˌæplɪˈkeɪʃn/", example: "Download the VocaQuest web application." },
  "apply": { meaning: "적용하다, 지원하다", pos: "v.", phonetic: "/əˈplaɪ/", example: "Apply what you learn in class." },
  "appoint": { meaning: "임명하다, 정하다", pos: "v.", phonetic: "/əˈpɔɪnt/", example: "Appoint a class study team leader." },
  "appointment": { meaning: "약속, 예약, 임명", pos: "n.", phonetic: "/əˈpɔɪntmənt/", example: "Make a doctor appointment." },
  "apposite": { meaning: "적절한, 딱 맞는", pos: "a.", phonetic: "/ˈæpəzɪt/", example: "An apposite example illustrates the point." },
  "appraisal": { meaning: "평가, 감정", pos: "n.", phonetic: "/əˈpreɪzl/", example: "Annual student academic appraisal." },
  "appraise": { meaning: "평가하다, 감정하다", pos: "v.", phonetic: "/əˈpreɪz/", example: "Appraise essays on originality." },
  "appreciate": { meaning: "감사하다, 진가를 인정하다, 감상하다", pos: "v.", phonetic: "/əˈpriːʃieɪt/", example: "I appreciate your kind support." },
  "appreciation": { meaning: "감사, 이해, 감상", pos: "n.", phonetic: "/əˌpriːʃiˈeɪʃn/", example: "Show appreciation to your devoted parents." },
  "apprehend": { meaning: "체포하다, 파악하다, 염려하다", pos: "v.", phonetic: "/ˌæprɪˈhend/", example: "Police apprehended the burglar." },
  "apprehension": { meaning: "불안, 염려, 체포", pos: "n.", phonetic: "/ˌæprɪˈhenʃn/", example: "Calm your mind from sudden apprehension." },
  "apprentice": { meaning: "도제, 수습생", pos: "n.", phonetic: "/əˈprentɪs/", example: "The apprentice baker learned from the master." },
  "approach": { meaning: "접근하다; 접근법", pos: "v./n.", phonetic: "/əˈproʊtʃ/", example: "A smart scientific approach to English." },
  "appropriate": { meaning: "적절한, 알맞은; 책정하다", pos: "a./v.", phonetic: "/əˈproʊpriət/", example: "Use appropriate vocabulary in essays." },
  "approval": { meaning: "승인, 찬성, 인정", pos: "n.", phonetic: "/əˈpruːvl/", example: "Get parent approval for the school field trip." },
  "approve": { meaning: "찬성하다, 승인하다", pos: "v.", phonetic: "/əˈpruːv/", example: "The principal approved the new study club." },
  "approximate": { meaning: "대략의; 근접하다", pos: "a./v.", phonetic: "/əˈprɑːksɪmət/", example: "The approximate distance is five miles." },
  "apron": { meaning: "앞치마", pos: "n.", phonetic: "/ˈeɪprən/", example: "Wear a clean cooking apron in the kitchen." },
  "aquarium": { meaning: "수족관, 아쿠아리움", pos: "n.", phonetic: "/əˈkweriəm/", example: "See colorful exotic fish at the aquarium." },
  "aquatic": { meaning: "수생의, 물의", pos: "a.", phonetic: "/əˈkwɑːtɪk/", example: "Protect fragile aquatic ecosystems." },
  "aqueduct": { meaning: "수도교, 수로", pos: "n.", phonetic: "/ˈækwɪdʌkt/", example: "Ancient Roman stone aqueducts." },
  "arbiter": { meaning: "결정권자, 중재인", pos: "n.", phonetic: "/ˈɑːrbɪtər/", example: "An impartial arbiter of debate." },
  "arbitrary": { meaning: "임의의, 제멋대로의", pos: "a.", phonetic: "/ˈɑːrbətreri/", example: "Avoid making arbitrary decisions." },
  "arbitration": { meaning: "중재, 조정", pos: "n.", phonetic: "/ˌɑːrbɪˈtreɪʃn/", example: "Settle business disputes by arbitration." },
  "arcade": { meaning: "아케이드, 오락실", pos: "n.", phonetic: "/ɑːrˈkeɪd/", example: "Play arcade games with friends." },
  "arch": { meaning: "아치, 활모양; 아치를 그리다", pos: "n./v.", phonetic: "/ɑːrtʃ/", example: "Walk under the historic marble arch." },
  "archaeology": { meaning: "고고학", pos: "n.", phonetic: "/ˌɑːrkiˈɑːlədʒi/", example: "Archaeology uncovers ancient ruins." },
  "archer": { meaning: "궁수, 활 쏘는 사람", pos: "n.", phonetic: "/ˈɑːrtʃər/", example: "Korean archers won Olympic gold medals." },
  "archery": { meaning: "양궁, 궁술", pos: "n.", phonetic: "/ˈɑːrtʃəri/", example: "Practice precision in Olympic archery." },
  "architect": { meaning: "건축가, 설계자", pos: "n.", phonetic: "/ˈɑːrkɪtekt/", example: "The architect designed modern green homes." },
  "architecture": { meaning: "건축, 건축학", pos: "n.", phonetic: "/ˈɑːrkɪtektʃər/", example: "Admire traditional Korean architecture." },
  "archive": { meaning: "기록 보관소; 보관하다", pos: "n./v.", phonetic: "/ˈɑːrkaɪv/", example: "Store historic documents in the digital archive." },
  "arctic": { meaning: "북극의, 극한의; 북극", pos: "a./n.", phonetic: "/ˈɑːrktɪk/", example: "Polar bears roam the icy Arctic." },
  "ardent": { meaning: "열렬한, 열심인", pos: "a.", phonetic: "/ˈɑːrdnt/", example: "An ardent supporter of public education." },
  "arena": { meaning: "경기장, 무대", pos: "n.", phonetic: "/əˈriːnə/", example: "Cheer in the crowded sports arena." },
  "arise": { meaning: "발생하다, 일어나다", pos: "v.", phonetic: "/əˈraɪz/", example: "Problems arise from miscommunication." },
  "arithmetic": { meaning: "산수, 연산", pos: "n.", phonetic: "/əˈrɪθmətɪk/", example: "Basic arithmetic addition and subtraction." },
  "arm": { meaning: "팔, 무기; 무장하다", pos: "n./v.", phonetic: "/ɑːrm/", example: "Raise both arms and stretch." },
  "armor": { meaning: "갑옷, 장갑", pos: "n.", phonetic: "/ˈɑːrmər/", example: "Medieval knights wore heavy iron armor." },
  "aroma": { meaning: "향기, 방향", pos: "n.", phonetic: "/əˈroʊmə/", example: "The comforting aroma of morning coffee." },
  "aromatic": { meaning: "향기로운, 방향성의", pos: "a.", phonetic: "/ˌærəˈmætɪk/", example: "Aromatic herbal teas soothe the mind." },
  "arouse": { meaning: "일으키다, 자극하다", pos: "v.", phonetic: "/əˈraʊz/", example: "Arouse student curiosity with puzzles." },
  "arrange": { meaning: "정리하다, 배열하다, 주선하다", pos: "v.", phonetic: "/əˈreɪndʒ/", example: "Arrange books alphabetically on the shelf." },
  "arrangement": { meaning: "배열, 정리, 준비", pos: "n.", phonetic: "/əˈreɪndʒmənt/", example: "Make study room seating arrangements." },
  "array": { meaning: "배열, 정렬; 배열하다", pos: "n./v.", phonetic: "/əˈreɪ/", example: "A rich array of English study tools." },
  "arrears": { meaning: "연체금, 체납", pos: "n.", phonetic: "/əˈrɪrz/", example: "Pay water utility bills without arrears." },
  "arrest": { meaning: "체포하다, 저지하다; 체포", pos: "v./n.", phonetic: "/əˈrest/", example: "Police arrested the dangerous criminal." },
  "arrival": { meaning: "도착, 도착자", pos: "n.", phonetic: "/əˈraɪvl/", example: "Check airport flight arrival times." },
  "arrive": { meaning: "도착하다, 도달하다", pos: "v.", phonetic: "/əˈraɪv/", example: "The train arrives at 3 PM." },
  "arrogance": { meaning: "오만, 거만", pos: "n.", phonetic: "/ˈærəɡəns/", example: "Humility is far better than arrogance." },
  "arrogant": { meaning: "오만한, 거만한", pos: "a.", phonetic: "/ˈærəɡənt/", example: "Never be arrogant toward classmates." },
  "arrow": { meaning: "화살, 화살표", pos: "n.", phonetic: "/ˈæroʊ/", example: "Follow the green navigation arrow." },
  "arson": { meaning: "방화", pos: "n.", phonetic: "/ˈɑːrsn/", example: "Arson is a severe criminal offense." },
  "artery": { meaning: "동맥, 주요 간선도로", pos: "n.", phonetic: "/ˈɑːrtəri/", example: "Arteries carry oxygenated blood from the heart." },
  "article": { meaning: "기사, 조항, 물품, 관사", pos: "n.", phonetic: "/ˈɑːrtɪkl/", example: "Read an informative science magazine article." },
  "articulate": { meaning: "또렷이 말하다; 명확한", pos: "v./a.", phonetic: "/ɑːrˈtɪkjuleɪt/", example: "Articulate your thoughts with clarity." },
  "artifact": { meaning: "유물, 가공품", pos: "n.", phonetic: "/ˈɑːrtɪfækt/", example: "Ancient bronze artifacts in the museum." },
  "artificial": { meaning: "인공의, 모조의", pos: "a.", phonetic: "/ˌɑːrtɪˈfɪʃl/", example: "Artificial intelligence transforms learning." },
  "artillery": { meaning: "대포, 포병대", pos: "n.", phonetic: "/ɑːrˈtɪləri/", example: "Military defense artillery units." },
  "artisan": { meaning: "장인, 기능공", pos: "n.", phonetic: "/ˈɑːrtəzn/", example: "Skilled ceramic artisans craft pottery." },
  "artist": { meaning: "예술가, 미술가", pos: "n.", phonetic: "/ˈɑːrtɪst/", example: "The artist painted a beautiful portrait." },
  "artistic": { meaning: "예술적인, 기교 있는", pos: "a.", phonetic: "/ɑːrˈtɪstɪk/", example: "Cultivate your personal artistic talents." },
  "ascend": { meaning: "올라가다, 상승하다", pos: "v.", phonetic: "/əˈsend/", example: "Hikers ascend the mountain summit." },
  "ascendancy": { meaning: "우세, 지배력", pos: "n.", phonetic: "/əˈsendənsi/", example: "Gain moral and intellectual ascendancy." },
  "ascent": { meaning: "상승, 오르막길", pos: "n.", phonetic: "/əˈsent/", example: "A steep rocky ascent to the peak." },
  "ascertain": { meaning: "확인하다, 알아내다", pos: "v.", phonetic: "/ˌæsərˈteɪn/", example: "Ascertain the true facts of the case." },
  "ash": { meaning: "재, 화산재", pos: "n.", phonetic: "/æʃ/", example: "Volcanic ash blanketed the town." },
  "ashamed": { meaning: "부끄러운, 창피한", pos: "a.", phonetic: "/əˈʃeɪmd/", example: "Never be ashamed of asking for help." },
  "ashore": { meaning: "해안으로, 물가로", pos: "ad.", phonetic: "/əˈʃɔːr/", example: "Sailors swam ashore safely." },
  "aside": { meaning: "한쪽으로, 제쳐두고", pos: "ad.", phonetic: "/əˈsaɪd/", example: "Set aside distractions while studying." },
  "ask": { meaning: "묻다, 요청하다, 질문하다", pos: "v.", phonetic: "/æsk/", example: "Feel free to ask any English questions." },
  "asleep": { meaning: "잠든, 잠들어 있는", pos: "a.", phonetic: "/əˈsliːp/", example: "The baby is fast asleep in the crib." },
  "asparagus": { meaning: "아스파라거스", pos: "n.", phonetic: "/əˈspærəɡəs/", example: "Cook tender green asparagus with steak." },
  "aspect": { meaning: "측면, 양상, 관점", pos: "n.", phonetic: "/ˈæspekt/", example: "Consider every aspect of the question." },
  "aspersion": { meaning: "비방, 중상모략", pos: "n.", phonetic: "/əˈspɜːrʒn/", example: "Cast no aspersions on teammates." },
  "asphalt": { meaning: "아스팔트, 포장재", pos: "n.", phonetic: "/ˈæsfɔːlt/", example: "Pave the new city road with asphalt." },
  "aspiration": { meaning: "열망, 포부", pos: "n.", phonetic: "/ˌæspəˈreɪʃn/", example: "Noble aspirations inspire great work." },
  "aspire": { meaning: "열망하다, 염원하다", pos: "v.", phonetic: "/əˈspaɪər/", example: "Aspire to become a great scholar." },
  "assassin": { meaning: "암살자", pos: "n.", phonetic: "/əˈsæsn/", example: "Guards captured the hidden assassin." },
  "assassinate": { meaning: "암살하다", pos: "v.", phonetic: "/əˈsæsɪneɪt/", example: "History records attempts to assassinate kings." },
  "assassination": { meaning: "암살", pos: "n.", phonetic: "/əˌsæsɪˈneɪʃn/", example: "Lincoln's tragic historical assassination." },
  "assault": { meaning: "공격하다, 폭행하다; 공격", pos: "v./n.", phonetic: "/əˈsɔːlt/", example: "Law strictly punishes physical assault." },
  "assemble": { meaning: "모으다, 집합시키다, 조립하다", pos: "v.", phonetic: "/əˈsembl/", example: "Assemble student council members in the hall." },
  "assembly": { meaning: "집회, 의회, 조립", pos: "n.", phonetic: "/əˈsembli/", example: "Morning school general assembly." },
  "assert": { meaning: "주장하다, 단언하다", pos: "v.", phonetic: "/əˈsɜːrt/", example: "Assert your opinions with confidence." },
  "assertion": { meaning: "주장, 단언", pos: "n.", phonetic: "/əˈsɜːrʃn/", example: "Back up your assertion with data." },
  "assess": { meaning: "평가하다, 사정하다", pos: "v.", phonetic: "/əˈses/", example: "Assess student progress continuously." },
  "assessment": { meaning: "평가, 사정", pos: "n.", phonetic: "/əˈsesmənt/", example: "Formative vocabulary learning assessment." },
  "asset": { meaning: "자산, 재산, 강점", pos: "n.", phonetic: "/ˈæset/", example: "Knowledge is an invaluable lifelong asset." },
  "assiduous": { meaning: "근면한, 끈기 있는", pos: "a.", phonetic: "/əˈsɪdʒuəs/", example: "Assiduous students achieve top results." },
  "assign": { meaning: "배정하다, 부여하다, 할당하다", pos: "v.", phonetic: "/əˈsaɪn/", example: "The teacher assigned daily vocabulary homework." },
  "assignment": { meaning: "과제, 숙제, 배정", pos: "n.", phonetic: "/əˈsaɪnmənt/", example: "Complete your English assignment promptly." },
  "assimilate": { meaning: "동화되다, 흡수하다, 이해하다", pos: "v.", phonetic: "/əˈsɪməleɪt/", example: "Assimilate new information smoothly." },
  "assist": { meaning: "돕다, 원조하다; 도움", pos: "v./n.", phonetic: "/əˈsɪst/", example: "Assist teammates during group projects." },
  "assistance": { meaning: "도움, 조력, 지원", pos: "n.", phonetic: "/əˈsɪstəns/", example: "Thank you for your warm assistance." },
  "assistant": { meaning: "조수, 보조자; 보조의", pos: "n./a.", phonetic: "/əˈsɪstənt/", example: "The teaching assistant graded quizzes." },
  "associate": { meaning: "연상하다, 교제하다; 동료", pos: "v./n.", phonetic: "/əˈsoʊʃieɪt/", example: "Associate English words with vivid images." },
  "association": { meaning: "협회, 연계, 연상", pos: "n.", phonetic: "/əˌsoʊʃiˈeɪʃn/", example: "The international language teacher association." },
  "assorted": { meaning: "여러 가지의, 다채로운", pos: "a.", phonetic: "/əˈsɔːrtɪd/", example: "A box of assorted gourmet cookies." },
  "assortment": { meaning: "모음, 모듬", pos: "n.", phonetic: "/əˈsɔːrtmənt/", example: "A rich assortment of vocabulary games." },
  "assume": { meaning: "추정하다, 떠맡다", pos: "v.", phonetic: "/əˈsuːm/", example: "Do not assume before checking facts." },
  "assumption": { meaning: "가정, 추정", pos: "n.", phonetic: "/əˈsʌmpʃn/", example: "Question unproven scientific assumptions." },
  "assurance": { meaning: "확신, 보증, 자신감", pos: "n.", phonetic: "/əˈʃʊrəns/", example: "Give full assurance of exam security." },
  "assure": { meaning: "확신시키다, 보장하다", pos: "v.", phonetic: "/əˈʃʊr/", example: "I assure you that daily study works." },
  "astonish": { meaning: "깜짝 놀라게 하다", pos: "v.", phonetic: "/əˈstɑːnɪʃ/", example: "Her perfect test score astonished everyone." },
  "astonishing": { meaning: "놀라운, 눈부신", pos: "a.", phonetic: "/əˈstɑːnɪʃɪŋ/", example: "An astonishing vocabulary improvement." },
  "astonishment": { meaning: "놀라움, 경탄", pos: "n.", phonetic: "/əˈstɑːnɪʃmənt/", example: "Look at the magic trick in astonishment." },
  "astound": { meaning: "경악시키다, 큰 충격을 주다", pos: "v.", phonetic: "/əˈstaʊnd/", example: "Astound audiences with scientific discoveries." },
  "astronomer": { meaning: "천문학자", pos: "n.", phonetic: "/əˈstrɑːnəmər/", example: "Astronomers observe distant galaxies." },
  "astronomy": { meaning: "천문학", pos: "n.", phonetic: "/əˈstrɑːnəmi/", example: "Study astronomy and the solar system." },
  "astute": { meaning: "기민한, 영악한, 통찰력 있는", pos: "a.", phonetic: "/əˈstuːt/", example: "Astute observation of sentence nuances." },
  "athlete": { meaning: "운동선수", pos: "n.", phonetic: "/ˈæθliːt/", example: "Olympic athletes train with devotion." },
  "athletic": { meaning: "운동의, 탄탄한", pos: "a.", phonetic: "/æθˈletɪk/", example: "Participate in annual athletic competitions." },
  "atmosphere": { meaning: "대기, 공기, 분위기", pos: "n.", phonetic: "/ˈætməsfɪr/", example: "The Earth's protective atmosphere." },
  "atmospheric": { meaning: "대기의, 분위기 있는", pos: "a.", phonetic: "/ˌætməsˈferɪk/", example: "Measure atmospheric air pressure." },
  "atoll": { meaning: "환초, 고리 모양 산호섬", pos: "n.", phonetic: "/ˈætɔːl/", example: "Tropical atoll in the clear Pacific." },
  "atom": { meaning: "원자", pos: "n.", phonetic: "/ˈætəm/", example: "Atoms are the building blocks of matter." },
  "atomic": { meaning: "원자의, 원자력의", pos: "a.", phonetic: "/əˈtɑːmɪk/", example: "Study atomic structure in chemistry." },
  "attach": { meaning: "붙이다, 첨부하다", pos: "v.", phonetic: "/əˈtætʃ/", example: "Attach the homework file to your email." },
  "attachment": { meaning: "첨부파일, 부착, 애착", pos: "n.", phonetic: "/əˈtætʃmənt/", example: "Download the email document attachment." },
  "attack": { meaning: "공격하다; 공격, 발작", pos: "v./n.", phonetic: "/əˈtæk/", example: "Defend against virus computer attacks." },
  "attain": { meaning: "달성하다, 도달하다", pos: "v.", phonetic: "/əˈteɪn/", example: "Attain high English reading proficiency." },
  "attainment": { meaning: "달성, 성취, 학식", pos: "n.", phonetic: "/əˈteɪnmənt/", example: "High levels of academic attainment." },
  "attempt": { meaning: "시도하다; 시도", pos: "v./n.", phonetic: "/əˈtempt/", example: "Attempt every question on the quiz." },
  "attend": { meaning: "참석하다, 주의를 기울이다", pos: "v.", phonetic: "/əˈtend/", example: "Attend English lectures regularly." },
  "attendance": { meaning: "출석, 참석", pos: "n.", phonetic: "/əˈtendəns/", example: "Maintain a perfect school attendance record." },
  "attention": { meaning: "주의, 주목, 관심", pos: "n.", phonetic: "/əˈtenʃn/", example: "Pay close attention to teacher guidance." },
  "attentive": { meaning: "주의 깊은, 세심한", pos: "a.", phonetic: "/əˈtentɪv/", example: "An attentive student learns rapidly." },
  "attitude": { meaning: "태도, 자세, 사고방식", pos: "n.", phonetic: "/ˈætɪtuːd/", example: "A positive attitude leads to triumph." },
  "attorney": { meaning: "변호사, 대리인", pos: "n.", phonetic: "/əˈtɜːrni/", example: "Consult a professional legal attorney." },
  "attract": { meaning: "끌어당기다, 매혹하다", pos: "v.", phonetic: "/əˈtrækt/", example: "Magnets attract iron filings." },
  "attraction": { meaning: "매력, 명소, 인력", pos: "n.", phonetic: "/əˈtrækʃn/", example: "Visit famous city tourist attractions." },
  "attractive": { meaning: "매력적인, 마음을 끄는", pos: "a.", phonetic: "/əˈtræktɪv/", example: "An attractive presentation slide design." },
  "attribute": { meaning: "~의 탓으로 돌리다; 속성", pos: "v./n.", phonetic: "/əˈtrɪbjuːt/", example: "Attribute success to relentless effort." },
  "auction": { meaning: "경매; 경매로 팔다", pos: "n./v.", phonetic: "/ˈɔːkʃn/", example: "Artworks sold at the charity auction." },
  "audacious": { meaning: "대담한, 뻔뻔한", pos: "a.", phonetic: "/ɔːˈdeɪʃəs/", example: "An audacious goal of 3,000 words!" },
  "audience": { meaning: "청중, 관객, 시청자", pos: "n.", phonetic: "/ˈɔːdiəns/", example: "The audience gave a standing ovation." },
  "audio": { meaning: "오디오, 음향; 음향의", pos: "n./a.", phonetic: "/ˈɔːdioʊ/", example: "Listen to native audio recordings." },
  "audit": { meaning: "감사, 회계 감사; 감사하다", pos: "n./v.", phonetic: "/ˈɔːdɪt/", example: "Conduct the annual financial audit." },
  "auditorium": { meaning: "강당, 대강의실", pos: "n.", phonetic: "/ˌɔːdɪˈtɔːriəm/", example: "Gather in the school auditorium." },
  "augur": { meaning: "전조가 되다; 점쟁이", pos: "v./n.", phonetic: "/ˈɔːɡər/", example: "Daily practice augurs future triumph." },
  "aunt": { meaning: "이모, 고모, 숙모", pos: "n.", phonetic: "/ænt/", example: "Visit aunt and uncle on holidays." },
  "aura": { meaning: "아우라, 분위기, 기운", pos: "n.", phonetic: "/ˈɔːrə/", example: "A bright aura of intellectual curiosity." },
  "auspicious": { meaning: "상서로운, 길조의", pos: "a.", phonetic: "/ɔːˈspɪʃəs/", example: "An auspicious start to a new semester." },
  "authentic": { meaning: "진짜의, 진정한, 신뢰할 수 있는", pos: "a.", phonetic: "/ɔːˈθentɪk/", example: "Experience authentic English dialogues." },
  "authenticity": { meaning: "진정성, 진짜임", pos: "n.", phonetic: "/ˌɔːθenˈtɪsəti/", example: "Verify the authenticity of historical texts." },
  "author": { meaning: "저자, 작가; 저술하다", pos: "n./v.", phonetic: "/ˈɔːθər/", example: "The famous author signed books." },
  "authority": { meaning: "권위, 권한, 당국", pos: "n.", phonetic: "/əˈθɔːrəti/", example: "A leading authority in linguistics." },
  "authorize": { meaning: "권한을 부여하다, 승인하다", pos: "v.", phonetic: "/ˈɔːθəraɪz/", example: "Authorize official student access." },
  "auto": { meaning: "자동차, 자동의", pos: "n./a.", phonetic: "/ˈɔːtoʊ/", example: "Auto repair shop." },
  "autobiography": { meaning: "자서전", pos: "n.", phonetic: "/ˌɔːtəbaɪˈɑːɡrəfi/", example: "Read the scientist's inspiring autobiography." },
  "automatic": { meaning: "자동의, 무의식적인", pos: "a.", phonetic: "/ˌɔːtəˈmætɪk/", example: "Automatic dictionary search fallback." },
  "automation": { meaning: "자동화", pos: "n.", phonetic: "/ˌɔːtəˈmeɪʃn/", example: "Factory automation increases efficiency." },
  "automobile": { meaning: "자동차", pos: "n.", phonetic: "/ˈɔːtəməbiːl/", example: "The evolution of the modern automobile." },
  "autonomous": { meaning: "자율의, 자주적인", pos: "a.", phonetic: "/ɔːˈtɑːnəməs/", example: "Autonomous self-driving electric cars." },
  "autonomy": { meaning: "자율성, 자치", pos: "n.", phonetic: "/ɔːˈtɑːnəmi/", example: "Encourage learner autonomy in students." },
  "autumn": { meaning: "가을", pos: "n.", phonetic: "/ˈɔːtəm/", example: "Leaves turn red in autumn." },
  "avail": { meaning: "이용하다; 효용, 이익", pos: "v./n.", phonetic: "/əˈveɪl/", example: "Avail yourself of rich online lessons." },
  "availability": { meaning: "이용 가능성, 유효성", pos: "n.", phonetic: "/əˌveɪləˈbɪləti/", example: "Check reference book availability." },
  "available": { meaning: "이용 가능한, 시간이 있는", pos: "a.", phonetic: "/əˈveɪləbl/", example: "Free vocabulary decks are available." },
  "avalanche": { meaning: "눈사태, 쇄도", pos: "n.", phonetic: "/ˈævəlæntʃ/", example: "An avalanche of new ideas." },
  "avenue": { meaning: "대로, 가", pos: "n.", phonetic: "/ˈævənuː/", example: "Walk along Fifth Avenue." },
  "average": { meaning: "평균의; 평균, 평균을 내다", pos: "a./n./v.", phonetic: "/ˈævrɪdʒ/", example: "Score far above the class average." },
  "aviation": { meaning: "항공, 비행", pos: "n.", phonetic: "/ˌeɪviˈeɪʃn/", example: "The history of civil aviation." },
  "avoid": { meaning: "피하다, 방지하다", pos: "v.", phonetic: "/əˈvɔɪd/", example: "Avoid making common spelling mistakes." },
  "avoidance": { meaning: "회피, 기피", pos: "n.", phonetic: "/əˈvɔɪdəns/", example: "Conflict avoidance through peaceful dialogue." },
  "avow": { meaning: "맹세하다, 공언하다", pos: "v.", phonetic: "/əˈvaʊ/", example: "Avow your lifelong love of learning." },
  "await": { meaning: "기다리다, 고대하다", pos: "v.", phonetic: "/əˈweɪt/", example: "Exciting opportunities await diligent students." },
  "awake": { meaning: "깨어있는; 깨우다", pos: "a./v.", phonetic: "/əˈweɪk/", example: "Stay awake and alert in class." },
  "awaken": { meaning: "일깨우다, 각성시키다", pos: "v.", phonetic: "/əˈweɪkən/", example: "Awaken your latent intellectual potential." },
  "award": { meaning: "수여하다; 상, 상금", pos: "v./n.", phonetic: "/əˈwɔːrd/", example: "Win the grand academic prize award." },
  "aware": { meaning: "알고 있는, 인식하는", pos: "a.", phonetic: "/əˈwer/", example: "Be aware of your study habits." },
  "awareness": { meaning: "인식, 자각, 의식", pos: "n.", phonetic: "/əˈwernəs/", example: "Raise environmental public awareness." },
  "away": { meaning: "멀리, 떨어져", pos: "ad.", phonetic: "/əˈweɪ/", example: "Throw away bad habits forever." },
  "awesome": { meaning: "경이로운, 멋진, 대단한", pos: "a.", phonetic: "/ˈɔːsəm/", example: "You achieved an awesome quiz score!" },
  "awful": { meaning: "끔찍한, 지독한", pos: "a.", phonetic: "/ˈɔːfl/", example: "Don't worry about an awful first draft." },
  "awkward": { meaning: "어색한, 서투른", pos: "a.", phonetic: "/ˈɔːkwərd/", example: "Overcome awkward pauses in speech." },
  "axis": { meaning: "축, 중심선", pos: "n.", phonetic: "/ˈæksɪs/", example: "The Earth rotates on its tilted axis." },
  "baby": { meaning: "아기, 유아", pos: "n.", phonetic: "/ˈbeɪbi/", example: "The sleeping baby looks peaceful." },
  "bad": { meaning: "나쁜, 서투른", pos: "a.", phonetic: "/bæd/", example: "Smoking is bad for your health." },
  "badge": { meaning: "배지, 표장, 휘장", pos: "n.", phonetic: "/bædʒ/", example: "Wear your school emblem badge." },
  "baffle": { meaning: "당황하게 하다, 어리둥절하게 하다", pos: "v.", phonetic: "/ˈbæfl/", example: "The riddle baffled all students." },
  "bag": { meaning: "가방, 자루", pos: "n.", phonetic: "/bæɡ/", example: "Pack books into your school bag." },
  "baggage": { meaning: "수하물, 짐", pos: "n.", phonetic: "/ˈbæɡɪdʒ/", example: "Claim baggage at the airport terminal." },
  "bail": { meaning: "보석금; 보석으로 풀어주다", pos: "n./v.", phonetic: "/beɪl/", example: "Release the suspect on bail." },
  "bait": { meaning: "미끼; 미끼를 놓다", pos: "n./v.", phonetic: "/beɪt/", example: "Fishermen put bait on hooks." },
  "bake": { meaning: "굽다, 빵을 굽다", pos: "v.", phonetic: "/beɪk/", example: "Bake fresh whole wheat bread." },
  "baker": { meaning: "제빵사, 빵집 주인", pos: "n.", phonetic: "/ˈbeɪkər/", example: "The baker bakes fresh bread every dawn." },
  "bakery": { meaning: "빵집, 제과점", pos: "n.", phonetic: "/ˈbeɪkəri/", example: "Buy warm croissants at the local bakery." },
  "balance": { meaning: "균형, 잔고; 균형을 잡다", pos: "n./v.", phonetic: "/ˈbæləns/", example: "Maintain a healthy study-life balance." },
  "balcony": { meaning: "발코니, 베란다", pos: "n.", phonetic: "/ˈbælkəni/", example: "Watch the morning sunrise from the balcony." },
  "bald": { meaning: "대머리의, 민숭민숭한", pos: "a.", phonetic: "/bɔːld/", example: "The majestic American bald eagle." },
  "ball": { meaning: "공, 무도회", pos: "n.", phonetic: "/bɔːl/", example: "Pass the soccer ball accurately." },
  "ballad": { meaning: "발라드, 서정 가요", pos: "n.", phonetic: "/ˈbæləd/", example: "Sing a gentle acoustic ballad." },
  "ballet": { meaning: "발레, 발레단", pos: "n.", phonetic: "/bæˈleɪ/", example: "Perform graceful classical ballet." },
  "balloon": { meaning: "풍선, 기구", pos: "n.", phonetic: "/bəˈluːn/", example: "Colorful birthday party balloons." },
  "ballot": { meaning: "투표용지, 무기명 투표; 투표하다", pos: "n./v.", phonetic: "/ˈbælət/", example: "Cast your secret ballot in student elections." },
  "bamboo": { meaning: "대나무", pos: "n.", phonetic: "/ˌbæmˈbuː/", example: "Pandas eat fresh bamboo leaves." },
  "ban": { meaning: "금지하다; 금지령", pos: "v./n.", phonetic: "/bæn/", example: "Ban smartphone distractions during exams." },
  "banana": { meaning: "바나나", pos: "n.", phonetic: "/bəˈnænə/", example: "Bananas are rich in potassium." },
  "bandage": { meaning: "붕대; 붕대를 감다", pos: "n./v.", phonetic: "/ˈbændɪdʒ/", example: "Wrap a clean bandage around the cut." },
  "bandit": { meaning: "강도, 노상강도", pos: "n.", phonetic: "/ˈbændɪt/", example: "The sheriff chased the desert bandit." },
  "bang": { meaning: "쾅 치다; 쾅 소리", pos: "v./n.", phonetic: "/bæŋ/", example: "The door slammed with a loud bang." },
  "bank": { meaning: "은행, 둑, 강가", pos: "n.", phonetic: "/bæŋk/", example: "Deposit savings in the bank." },
  "banker": { meaning: "은행가, 은행원", pos: "n.", phonetic: "/ˈbæŋkər/", example: "The banker gave financial advice." },
  "bankruptcy": { meaning: "파산, 도산", pos: "n.", phonetic: "/ˈbæŋkrəptsi/", example: "Prevent corporate bankruptcy through reform." },
  "banner": { meaning: "현수막, 배너, 기", pos: "n.", phonetic: "/ˈbænər/", example: "Hang a welcome banner in the lobby." },
  "banquet": { meaning: "연회, 만찬", pos: "n.", phonetic: "/ˈbæŋkwɪt/", example: "Attend the annual school banquet." },
  "bar": { meaning: "막대기, 장애물, 바; 막다", pos: "n./v.", phonetic: "/bɑːr/", example: "Raise the high jump bar." },
  "barbecue": { meaning: "바비큐; 바비큐 파티를 하다", pos: "n./v.", phonetic: "/ˈbɑːrbɪkjuː/", example: "Enjoy a weekend family barbecue." },
  "barber": { meaning: "이발사", pos: "n.", phonetic: "/ˈbɑːrbər/", example: "Get a neat haircut at the barber shop." },
  "bare": { meaning: "발가벗은, 순전한, 헐벗은", pos: "a.", phonetic: "/ber/", example: "Walk barefoot on the soft carpet." },
  "barely": { meaning: "간신히, 겨우, 거의 ~않다", pos: "ad.", phonetic: "/ˈberli/", example: "He barely made it on time." },
  "bargain": { meaning: "특가품, 흥정; 흥정하다", pos: "n./v.", phonetic: "/ˈbɑːrɡən/", example: "Buy great books at bargain prices." },
  "bark": { meaning: "짖다; 나무껍질", pos: "v./n.", phonetic: "/bɑːrk/", example: "The guard dog barks at strangers." },
  "barn": { meaning: "헛간, 외양간", pos: "n.", phonetic: "/bɑːrn/", example: "Store golden hay in the barn." },
  "barometer": { meaning: "기압계, 지표", pos: "n.", phonetic: "/bəˈrɑːmɪtər/", example: "Reading scores are a barometer of learning." },
  "barrel": { meaning: "통, 배럴 (약 159리터)", pos: "n.", phonetic: "/ˈbærəl/", example: "A wooden barrel filled with clean water." },
  "barren": { meaning: "황폐한, 불모의, 열매를 맺지 못하는", pos: "a.", phonetic: "/ˈbærən/", example: "Turn barren land into green gardens." },
  "barrier": { meaning: "장벽, 장애물", pos: "n.", phonetic: "/ˈbæriər/", example: "Break down language barriers." },
  "barter": { meaning: "물물교환하다; 물물교환", pos: "v./n.", phonetic: "/ˈbɑːrtər/", example: "Ancient traders bartered salt for silk." },
  "base": { meaning: "기초, 토대; 기반을 두다", pos: "n./v.", phonetic: "/beɪs/", example: "Build a solid foundational base." },
  "baseball": { meaning: "야구, 야구공", pos: "n.", phonetic: "/ˈbeɪsbɔːl/", example: "Play baseball after school." },
  "basement": { meaning: "지하실, 지하층", pos: "n.", phonetic: "/ˈbeɪsmənt/", example: "Practice music in the soundproof basement." },
  "basic": { meaning: "기본적인, 기초의", pos: "a.", phonetic: "/ˈbeɪsɪk/", example: "Master basic 3,000 vocabulary words." },
  "basin": { meaning: "대야, 분지, 유역", pos: "n.", phonetic: "/ˈbeɪsn/", example: "The Amazon river basin ecosystem." },
  "basis": { meaning: "근거, 기초, 기준", pos: "n.", phonetic: "/ˈbeɪsɪs/", example: "Practice on a daily regular basis." },
  "basket": { meaning: "바구니, 바스켓", pos: "n.", phonetic: "/ˈbæskɪt/", example: "A basket full of fresh red apples." },
  "basketball": { meaning: "농구, 농구공", pos: "n.", phonetic: "/ˈbæskɪtbɔːl/", example: "Shoot a basketball into the hoop." },
  "batch": { meaning: "한 묶음, 일괄 처리; 일괄 처리하다", pos: "n./v.", phonetic: "/bætʃ/", example: "A fresh batch of warm cookies." },
  "bath": { meaning: "목욕, 욕조", pos: "n.", phonetic: "/bæθ/", example: "Take a warm bath before bedtime." },
  "bathroom": { meaning: "화장실, 욕실", pos: "n.", phonetic: "/ˈbæθruːm/", example: "Wash your hands in the bathroom." },
  "battery": { meaning: "배터리, 건전지", pos: "n.", phonetic: "/ˈbætəri/", example: "Recharge your smartphone battery." },
  "battle": { meaning: "전투, 투쟁; 싸우다", pos: "n./v.", phonetic: "/ˈbætl/", example: "Win the battle against procrastination." },
  "bay": { meaning: "만(바다), 구역", pos: "n.", phonetic: "/beɪ/", example: "Ships anchor peacefully in the bay." },
  "beach": { meaning: "해변, 바닷가", pos: "n.", phonetic: "/biːtʃ/", example: "Build sandcastles on the sunny beach." },
  "beacon": { meaning: "봉화, 신호등, 지침", pos: "n.", phonetic: "/ˈbiːkən/", example: "Education is a beacon of hope." },
  "bead": { meaning: "구슬, 방울", pos: "n.", phonetic: "/biːd/", example: "Make a necklace with glass beads." },
  "beak": { meaning: "새의 부리", pos: "n.", phonetic: "/biːk/", example: "The parrot cracked seeds with its beak." },
  "beam": { meaning: "빛줄기, 대들보; 환하게 미소 짓다", pos: "n./v.", phonetic: "/biːm/", example: "Sunlight beams through the window." },
  "bean": { meaning: "콩", pos: "n.", phonetic: "/biːn/", example: "Soybeans are rich in healthy protein." },
  "bear": { meaning: "견디다, 품다; 곰", pos: "v./n.", phonetic: "/ber/", example: "Bear in mind that quality matters." },
  "beard": { meaning: "턱수염", pos: "n.", phonetic: "/bɪrd/", example: "Grandfather has a neat white beard." },
  "beast": { meaning: "짐승, 야수", pos: "n.", phonetic: "/biːst/", example: "Beauty and the Beast fairy tale." },
  "beat": { meaning: "때리다, 이기다, 고동치다; 박자", pos: "v./n.", phonetic: "/biːt/", example: "My heart beats with excitement." },
  "beautiful": { meaning: "아름다운, 훌륭한", pos: "a.", phonetic: "/ˈbjuːtɪfl/", example: "A beautiful rainbow after the rain." },
  "beauty": { meaning: "아름다움, 미, 미인", pos: "n.", phonetic: "/ˈbjuːti/", example: "Appreciate the natural beauty of flowers." },
  "become": { meaning: "~이 되다, 어울리다", pos: "v.", phonetic: "/bɪˈkʌm/", example: "She wants to become a doctor." },
  "bed": { meaning: "침대, 바닥", pos: "n.", phonetic: "/bed/", example: "Go to bed early to stay healthy." },
  "bedroom": { meaning: "침실, 방", pos: "n.", phonetic: "/ˈbedruːm/", example: "Keep your bedroom neat and tidy." },
  "beef": { meaning: "쇠고기, 소고기", pos: "n.", phonetic: "/biːf/", example: "Korean beef is world-renowned." },
  "beetle": { meaning: "딱정벌레", pos: "n.", phonetic: "/ˈbiːtl/", example: "The shiny green jewel beetle." },
  "before": { meaning: "~전에, 앞에; 이전에", pos: "prep./conj./ad.", phonetic: "/bɪˈfɔːr/", example: "Wash hands before every meal." },
  "beg": { meaning: "간청하다, 구걸하다", pos: "v.", phonetic: "/beɡ/", example: "I beg you to reconsider your choice." },
  "beggar": { meaning: "거지, 가난뱅이", pos: "n.", phonetic: "/ˈbeɡər/", example: "Help the poor beggar with food." },
  "begin": { meaning: "시작하다, 착수하다", pos: "v.", phonetic: "/bɪˈɡɪn/", example: "Classes begin at eight thirty." },
  "beginner": { meaning: "초보자, 입문자", pos: "n.", phonetic: "/bɪˈɡɪnər/", example: "A friendly vocabulary guide for beginners." },
  "beginning": { meaning: "시작, 출발, 처음", pos: "n.", phonetic: "/bɪˈɡɪnɪŋ/", example: "A good beginning makes a good ending." },
  "behalf": { meaning: "이익, 측, 대표", pos: "n.", phonetic: "/bɪˈhæf/", example: "Speak on behalf of the student council." },
  "behave": { meaning: "행동하다, 처신하다", pos: "v.", phonetic: "/bɪˈheɪv/", example: "Behave politely in public places." },
  "behavior": { meaning: "행동, 처신, 태도", pos: "n.", phonetic: "/bɪˈheɪvjər/", example: "Observe animal behavior in nature." },
  "behind": { meaning: "~의 뒤에; 뒤떨어져", pos: "prep./ad.", phonetic: "/bɪˈhaɪnd/", example: "Hide behind the tall tree." },
  "belief": { meaning: "신념, 믿음, 신앙", pos: "n.", phonetic: "/bɪˈliːf/", example: "Have strong belief in your abilities." },
  "believe": { meaning: "믿다, 생각하다", pos: "v.", phonetic: "/bɪˈliːv/", example: "Believe in yourself and study hard." },
  "bell": { meaning: "종, 벨", pos: "n.", phonetic: "/bel/", example: "The school bell rings at nine." },
  "belong": { meaning: "속하다, 소유물이다", pos: "v.", phonetic: "/bɪˈlɔːŋ/", example: "This textbook belongs to me." },
  "beloved": { meaning: "사랑하는, 인기 있는", pos: "a./n.", phonetic: "/bɪˈlʌvɪd/", example: "A beloved teacher remembered by all." },
  "below": { meaning: "~의 아래에, 밑에", pos: "prep./ad.", phonetic: "/bɪˈloʊ/", example: "Temperatures dropped below freezing." },
  "belt": { meaning: "벨트, 허리띠, 지대", pos: "n.", phonetic: "/belt/", example: "Fasten your airplane seat belt." },
  "bench": { meaning: "긴 의자, 벤치", pos: "n.", phonetic: "/bentʃ/", example: "Sit on the wooden park bench." },
  "beneficial": { meaning: "유익한, 이로운", pos: "a.", phonetic: "/ˌbenɪˈfɪʃl/", example: "Daily exercise is beneficial to memory." },
  "beneficiary": { meaning: "수혜자, 수익자", pos: "n.", phonetic: "/ˌbenɪˈfɪʃieri/", example: "Students are beneficiaries of free books." },
  "benefit": { meaning: "이익, 혜택; 이득을 얻다", pos: "n./v.", phonetic: "/ˈbenɪfɪt/", example: "Reap the benefits of diligent study." },
  "benevolence": { meaning: "자비, 인자함, 선행", pos: "n.", phonetic: "/bəˈnevələns/", example: "Treat all living beings with benevolence." },
  "benevolent": { meaning: "자비로운, 인정 많은", pos: "a.", phonetic: "/bəˈnevələnt/", example: "A kind and benevolent mentor." },
  "berth": { meaning: "침상, 정박지", pos: "n.", phonetic: "/bɜːrθ/", example: "Sleep in a train sleeper berth." },
  "beside": { meaning: "~옆에, ~에 비해", pos: "prep.", phonetic: "/bɪˈsaɪd/", example: "Sit beside your study partner." },
  "besides": { meaning: "게다가; ~외에도", pos: "ad./prep.", phonetic: "/bɪˈsaɪdz/", example: "Besides math, he excels in English." },
  "bestow": { meaning: "수여하다, 부여하다", pos: "v.", phonetic: "/bɪˈstoʊ/", example: "Bestow honors upon heroic firefighters." },
  "bet": { meaning: "내기하다, 확신하다; 내기", pos: "v./n.", phonetic: "/bet/", example: "I bet you will achieve top scores." },
  "betray": { meaning: "배신하다, 배반하다, 드러내다", pos: "v.", phonetic: "/bɪˈtreɪ/", example: "Never betray the trust of your friends." },
  "betrayal": { meaning: "배신, 배반", pos: "n.", phonetic: "/bɪˈtreɪəl/", example: "Forgive past betrayal and move forward." },
  "better": { meaning: "더 좋은, 더 나은; 향상시키다", pos: "a./ad./v.", phonetic: "/ˈbetər/", example: "Make today better than yesterday." },
  "beverage": { meaning: "음료, 마실 것", pos: "n.", phonetic: "/ˈbevərɪdʒ/", example: "Cold fruit juices and beverages." },
  "beware": { meaning: "조심하다, 주의하다", pos: "v.", phonetic: "/bɪˈwer/", example: "Beware of icy winter pavements." },
  "bewilder": { meaning: "당혹하게 하다, 어리둥절하게 하다", pos: "v.", phonetic: "/bɪˈwɪldər/", example: "Complex riddles bewilder beginners." },
  "beyond": { meaning: "~너머에, ~을 넘어서", pos: "prep./ad.", phonetic: "/bɪˈjɑːnd/", example: "Success lies beyond the comfort zone." },
  "bias": { meaning: "편견, 편향; 편향되게 하다", pos: "n./v.", phonetic: "/ˈbaɪəs/", example: "Evaluate arguments free from bias." },
  "biased": { meaning: "편향된, 선입견이 있는", pos: "a.", phonetic: "/ˈbaɪəst/", example: "Avoid biased news reports." },
  "bicycle": { meaning: "자전거", pos: "n.", phonetic: "/ˈbaɪsɪkl/", example: "Ride a bicycle to school safely." },
  "bid": { meaning: "입찰하다, 값을 부르다; 입찰", pos: "v./n.", phonetic: "/bɪd/", example: "Bid for the painting at the auction." },
  "big": { meaning: "큰, 커다란, 중요한", pos: "a.", phonetic: "/bɪɡ/", example: "An elephant is a very big animal." },
  "bilingual": { meaning: "이중언어를 구사하는", pos: "a.", phonetic: "/ˌbaɪˈlɪŋɡwəl/", example: "Become fluent and bilingual in English." },
  "bill": { meaning: "청구서, 계산서, 지폐, 법안", pos: "n.", phonetic: "/bɪl/", example: "Pay the monthly electricity bill." },
  "billion": { meaning: "십억 (1,000,000,000)", pos: "num./n.", phonetic: "/ˈbɪljən/", example: "Earth has over eight billion people." },
  "bin": { meaning: "쓰레기통, 상자", pos: "n.", phonetic: "/bɪn/", example: "Throw recyclable cans into the bin." },
  "bind": { meaning: "묶다, 결속하다, 제본하다", pos: "v.", phonetic: "/baɪnd/", example: "Bind book pages neatly." },
  "biography": { meaning: "전기, 일대기", pos: "n.", phonetic: "/baɪˈɑːɡrəfi/", example: "Read the biography of King Sejong." },
  "biology": { meaning: "생물학", pos: "n.", phonetic: "/baɪˈɑːlədʒi/", example: "Cell division in high school biology." },
  "bird": { meaning: "새, 조류", pos: "n.", phonetic: "/bɜːrd/", example: "Birds sing sweetly in the morning." },
  "birthday": { meaning: "생일", pos: "n.", phonetic: "/ˈbɜːrθdeɪ/", example: "Happy birthday to my dearest friend!" },
  "biscuit": { meaning: "비스킷, 쿠키", pos: "n.", phonetic: "/ˈbɪskɪt/", example: "Enjoy tea with butter biscuits." },
  "bishop": { meaning: "주교, 체스의 비숍", pos: "n.", phonetic: "/ˈbɪʃəp/", example: "Move the bishop across the chessboard." },
  "bite": { meaning: "물다, 깨물다; 물기, 한 입", pos: "v./n.", phonetic: "/baɪt/", example: "Take a crunchy bite of the red apple." },
  "bitter": { meaning: "쓴, 씁쓸한, 격심한", pos: "a.", phonetic: "/ˈbɪtər/", example: "Good medicine often tastes bitter." },
  "bizarre": { meaning: "기이한, 특이한", pos: "a.", phonetic: "/bɪˈzɑːr/", example: "A bizarre and fascinating sci-fi story." },
  "black": { meaning: "검은, 검은색의; 검은색", pos: "a./n.", phonetic: "/blæk/", example: "Wear a neat black jacket." },
  "blade": { meaning: "칼날, 날, 잎새", pos: "n.", phonetic: "/bleɪd/", example: "The sharp blade of safety skates." },
  "blame": { meaning: "비난하다, 탓하다; 비난", pos: "v./n.", phonetic: "/bleɪm/", example: "Don't blame others for your mistakes." },
  "bland": { meaning: "싱거운, 단조로운, 온화한", pos: "a.", phonetic: "/blænd/", example: "Eat bland food when your stomach hurts." },
  "blank": { meaning: "빈칸, 여백; 멍한, 비어있는", pos: "n./a.", phonetic: "/blæŋk/", example: "Fill in the blank with the correct word." },
  "blanket": { meaning: "담요, 이불", pos: "n.", phonetic: "/ˈblæŋkɪt/", example: "Wrap yourself in a cozy blanket." },
  "blast": { meaning: "폭발하다, 돌풍을 일으키다; 폭발", pos: "v./n.", phonetic: "/blæst/", example: "Rockets blast off into outer space." },
  "blaze": { meaning: "활활 타오르다; 불길, 화염", pos: "v./n.", phonetic: "/bleɪz/", example: "Campfires blaze warmly at night." },
  "bleed": { meaning: "피를 흘리다, 번지다", pos: "v.", phonetic: "/bliːd/", example: "Apply pressure when wounds bleed." },
  "blend": { meaning: "혼합하다, 조화되다; 혼합물", pos: "v./n.", phonetic: "/blend/", example: "Blend fruits into a healthy smoothie." },
  "bless": { meaning: "축복하다, 은총을 내리다", pos: "v.", phonetic: "/bles/", example: "Bless your family with joy and health." },
  "blessing": { meaning: "축복, 은혜, 승인", pos: "n.", phonetic: "/ˈblesɪŋ/", example: "Good health is a great blessing." },
  "blind": { meaning: "눈먼, 맹인의; 블라인드", pos: "a./n.", phonetic: "/blaɪnd/", example: "Guide dogs assist blind pedestrians." },
  "blink": { meaning: "눈을 깜빡이다, 깜빡거리다", pos: "v./n.", phonetic: "/blɪŋk/", example: "Blink eyes to prevent dryness." },
  "bliss": { meaning: "더없는 행복, 지복", pos: "n.", phonetic: "/blɪs/", example: "Reading a great book in blissful peace." },
  "blister": { meaning: "물집, 수포; 물집이 생기다", pos: "n./v.", phonetic: "/ˈblɪstər/", example: "Wear comfortable shoes to avoid blisters." },
  "blizzard": { meaning: "눈보라, 블리자드", pos: "n.", phonetic: "/ˈblɪzərd/", example: "Stay indoors during a severe winter blizzard." },
  "block": { meaning: "막다, 차단하다; 블록, 구역", pos: "v./n.", phonetic: "/blɑːk/", example: "Walk around the city block." },
  "blockade": { meaning: "봉쇄, 차단; 봉쇄하다", pos: "n./v.", phonetic: "/blɑːˈkeɪd/", example: "Naval blockade in times of conflict." },
  "blog": { meaning: "블로그; 블로그를 운영하다", pos: "n./v.", phonetic: "/blɑːɡ/", example: "Write an English study blog." },
  "blood": { meaning: "피, 혈액, 혈통", pos: "n.", phonetic: "/blʌd/", example: "Blood vessels transport oxygen." },
  "bloom": { meaning: "꽃피다, 번영하다; 꽃", pos: "v./n.", phonetic: "/bluːm/", example: "Spring flowers bloom in vibrant colors." },
  "blossom": { meaning: "꽃이 피다; 꽃, 결실", pos: "v./n.", phonetic: "/ˈblɑːsəm/", example: "Cherry blossoms bloom in April." },
  "blouse": { meaning: "블라우스, 여성용 셔츠", pos: "n.", phonetic: "/blaʊs/", example: "Wear a neat white blouse." },
  "blow": { meaning: "불다, 바람이 불다; 강타, 타격", pos: "v./n.", phonetic: "/bloʊ/", example: "Gentle spring winds blow." },
  "blue": { meaning: "파란, 푸른; 파란색, 우울한", pos: "a./n.", phonetic: "/bluː/", example: "The clear blue ocean." },
  "blur": { meaning: "흐리게 하다; 흐릿한 것", pos: "v./n.", phonetic: "/blɜːr/", example: "Raindrops blur the window view." },
  "blush": { meaning: "얼굴을 붉히다; 부끄러움", pos: "v./n.", phonetic: "/blʌʃ/", example: "Blush with happy shyness." },
  "board": { meaning: "판자, 칠판, 위원회; 탑승하다", pos: "n./v.", phonetic: "/bɔːrd/", example: "Board the airplane safely." },
  "boast": { meaning: "자랑하다, 뽐내다; 자랑", pos: "v./n.", phonetic: "/boʊst/", example: "Never boast vainly about high marks." },
  "boat": { meaning: "보트, 배", pos: "n.", phonetic: "/boʊt/", example: "Sail a small wooden boat on the lake." },
  "body": { meaning: "몸, 신체, 몸체", pos: "n.", phonetic: "/ˈbɑːdi/", example: "Exercise keeps your body fit." },
  "bold": { meaning: "용감한, 대담한, 굵은 서체", pos: "a.", phonetic: "/boʊld/", example: "Take bold steps toward your goals." },
  "boldness": { meaning: "대담함, 용기", pos: "n.", phonetic: "/ˈboʊldnəs/", example: "Action requires courage and boldness." },
  "bolt": { meaning: "볼트, 빗장, 번개; 뛰어나가다", pos: "n./v.", phonetic: "/boʊlt/", example: "Fasten the metal bolt with a wrench." },
  "bomb": { meaning: "폭탄; 폭파하다", pos: "n./v.", phonetic: "/bɑːm/", example: "Volcanic bombs ejected during eruptions." },
  "bond": { meaning: "유대, 결속, 채권; 결속시키다", pos: "n./v.", phonetic: "/bɑːnd/", example: "Build strong friendship bonds." },
  "bone": { meaning: "뼈, 골격", pos: "n.", phonetic: "/boʊn/", example: "Calcium keeps bones dense and strong." },
  "bonus": { meaning: "보너스, 상여금, 뜻밖의 선물", pos: "n.", phonetic: "/ˈboʊnəs/", example: "Earn bonus points on quiz streaks." },
  "book": { meaning: "책; 예약하다", pos: "n./v.", phonetic: "/bʊk/", example: "Read an inspiring English book." },
  "bookstore": { meaning: "서점", pos: "n.", phonetic: "/ˈbʊkstɔːr/", example: "Buy new workbooks at the bookstore." },
  "boom": { meaning: "붐, 호황, 쾅 소리; 급성장하다", pos: "n./v.", phonetic: "/buːm/", example: "The digital edtech learning boom." },
  "boost": { meaning: "증대시키다, 북돋우다; 증대", pos: "v./n.", phonetic: "/buːst/", example: "Daily practice boosts memory retention." },
  "booth": { meaning: "부스, 칸막이 방, 가판대", pos: "n.", phonetic: "/buːθ/", example: "Visit the school club festival booth." },
  "border": { meaning: "국경, 경계; 접하다", pos: "n./v.", phonetic: "/ˈbɔːrdər/", example: "Cross the national border safely." },
  "bore": { meaning: "지루하게 하다, 구멍을 뚫다; 지루한 사람", pos: "v./n.", phonetic: "/bɔːr/", example: "Repetitive tasks bore students." },
  "boredom": { meaning: "지루함, 권태", pos: "n.", phonetic: "/ˈbɔːrdəm/", example: "Turn boredom into creative study." },
  "borrow": { meaning: "빌리다, 차용하다", pos: "v.", phonetic: "/ˈbɑːroʊ/", example: "Borrow interesting books from the library." },
  "boss": { meaning: "상사, 두목; 지휘하다", pos: "n./v.", phonetic: "/bɔːs/", example: "A considerate and inspiring team boss." },
  "botany": { meaning: "식물학", pos: "n.", phonetic: "/ˈbɑːtəni/", example: "Study plant species in botany class." },
  "bother": { meaning: "괴롭히다, 신경 쓰이다; 성가심", pos: "v./n.", phonetic: "/ˈbɑːðər/", example: "Don't bother others in quiet study rooms." },
  "bottle": { meaning: "병, 물병", pos: "n.", phonetic: "/ˈbɑːtl/", example: "A bottle of fresh drinking water." },
  "bottom": { meaning: "바닥, 맨 아래, 기초", pos: "n.", phonetic: "/ˈbɑːtəm/", example: "Start from the bottom and climb up." },
  "bounce": { meaning: "튀다, 바운스하다; 튐", pos: "v./n.", phonetic: "/baʊns/", example: "The basketball bounces on the court." },
  "bound": { meaning: "~행의, 묶인, 꼭 ~하게 되어있는; 튀다", pos: "a./v.", phonetic: "/baʊnd/", example: "Hard work is bound to yield success." },
  "boundary": { meaning: "경계, 한계선", pos: "n.", phonetic: "/ˈbaʊndri/", example: "Respect personal privacy boundaries." },
  "bouquet": { meaning: "꽃다발", pos: "n.", phonetic: "/buˈkeɪ/", example: "Present a flower bouquet at graduation." },
  "bow": { meaning: "절하다, 숙이다; 활, 리본", pos: "v./n.", phonetic: "/baʊ/", example: "Bow politely to greet your teachers." },
  "bowl": { meaning: "그릇, 사발; 볼링을 치다", pos: "n./v.", phonetic: "/boʊl/", example: "A bowl of warm cereal with milk." },
  "bowling": { meaning: "볼링", pos: "n.", phonetic: "/ˈboʊlɪŋ/", example: "Bowl strikes in bowling." },
  "box": { meaning: "상자, 상자에 넣다; 권투하다", pos: "n./v.", phonetic: "/bɑːks/", example: "Put the toys inside the box." },
  "boxer": { meaning: "권투선수", pos: "n.", phonetic: "/ˈbɑːksər/", example: "The boxer trains with discipline." },
  "boxing": { meaning: "권투, 복싱", pos: "n.", phonetic: "/ˈbɑːksɪŋ/", example: "Olympic boxing championship match." },
  "boy": { meaning: "소년, 남자아이", pos: "n.", phonetic: "/bɔɪ/", example: "The young boy scored a goal." },
  "bracelet": { meaning: "팔찌", pos: "n.", phonetic: "/ˈbreɪslət/", example: "Wear a silver friendship bracelet." },
  "bracket": { meaning: "대괄호, 계층, 브래킷", pos: "n.", phonetic: "/ˈbrækɪt/", example: "Enclose math formulas in brackets." },
  "brag": { meaning: "자랑하다, 떠벌리다", pos: "v.", phonetic: "/bræɡ/", example: "Never brag about personal fortune." },
  "brain": { meaning: "뇌, 두뇌, 지능", pos: "n.", phonetic: "/breɪn/", example: "Exercise boosts brain power and memory." },
  "brake": { meaning: "브레이크, 제동장치; 제동을 걸다", pos: "n./v.", phonetic: "/breɪk/", example: "Step on the bicycle brake safely." },
  "branch": { meaning: "나뭇가지, 지사, 분야; 갈라지다", pos: "n./v.", phonetic: "/bræntʃ/", example: "Bird sits on the tree branch." },
  "brand": { meaning: "상표, 브랜드; 낙인을 찍다", pos: "n./v.", phonetic: "/brænd/", example: "Build a respected school study brand." },
  "brass": { meaning: "황동, 놋쇠, 금관악기", pos: "n.", phonetic: "/bræs/", example: "Play trumpet in the brass band." },
  "brave": { meaning: "용감한, 용기 있는", pos: "a.", phonetic: "/breɪv/", example: "Brave students speak up for justice." },
  "bravery": { meaning: "용기, 용감함", pos: "n.", phonetic: "/ˈbreɪvəri/", example: "Commend the firefighter for bravery." },
  "bread": { meaning: "빵, 식량", pos: "n.", phonetic: "/bred/", example: "Eat toast and bread for breakfast." },
  "break": { meaning: "부수다, 깨다, 휴식하다; 휴식", pos: "v./n.", phonetic: "/breɪk/", example: "Take a ten-minute study break." },
  "breakdown": { meaning: "고장, 분해, 분석 명세", pos: "n.", phonetic: "/ˈbreɪkdaʊn/", example: "A detailed breakdown of quiz scores." },
  "breakfast": { meaning: "아침 식사", pos: "n.", phonetic: "/ˈbrekfəst/", example: "Never skip your morning breakfast." },
  "breakthrough": { meaning: "돌파구, 비약적 발전", pos: "n.", phonetic: "/ˈbreɪkθruː/", example: "A scientific medical breakthrough." },
  "breath": { meaning: "숨, 호흡, 입김", pos: "n.", phonetic: "/breθ/", example: "Take a deep calming breath." },
  "breathe": { meaning: "숨을 쉬다, 호흡하다", pos: "v.", phonetic: "/briːð/", example: "Breathe deeply during meditation." },
  "breed": { meaning: "번식시키다, 기르다; 품종", pos: "v./n.", phonetic: "/briːd/", example: "Patience breeds steady mastery." },
  "breeze": { meaning: "산들바람, 미풍; 가볍게 지나가다", pos: "n./v.", phonetic: "/briːz/", example: "A cool refreshing morning breeze." },
  "brick": { meaning: "벽돌, 블록", pos: "n.", phonetic: "/brɪk/", example: "Build a sturdy house with red bricks." },
  "bride": { meaning: "신부, 새색시", pos: "n.", phonetic: "/braɪd/", example: "The smiling bride in a white wedding gown." },
  "bridegroom": { meaning: "신랑, 새신랑", pos: "n.", phonetic: "/ˈbraɪdɡruːm/", example: "The handsome bridegroom smiled warmly." },
  "bridge": { meaning: "다리, 교량; 다리를 놓다", pos: "n./v.", phonetic: "/brɪdʒ/", example: "Cross the bridge over the river." },
  "brief": { meaning: "짧은, 간단한; 브리핑하다", pos: "a./v.", phonetic: "/briːf/", example: "Write a brief summary of the text." },
  "briefcase": { meaning: "서류 가방", pos: "n.", phonetic: "/ˈbriːfkeɪs/", example: "Carry textbooks in a leather briefcase." },
  "briefly": { meaning: "간단히, 잠시", pos: "ad.", phonetic: "/ˈbriːfli/", example: "Explain the main idea briefly." },
  "bright": { meaning: "밝은, 영리한, 눈부신", pos: "a.", phonetic: "/braɪt/", example: "Bright students with cheerful smiles." },
  "brilliance": { meaning: "눈부심, 탁월함, 광채", pos: "n.", phonetic: "/ˈbrɪliəns/", example: "Admire the intellectual brilliance of Einstein." },
  "brilliant": { meaning: "눈부신, 훌륭한, 뛰어난", pos: "a.", phonetic: "/ˈbrɪliənt/", example: "A brilliant performance on the quiz." },
  "bring": { meaning: "가져오다, 데려오다, 초래하다", pos: "v.", phonetic: "/brɪŋ/", example: "Bring your vocabulary workbook to class." },
  "brisk": { meaning: "활발한, 상쾌한, 바쁜", pos: "a.", phonetic: "/brɪsk/", example: "Take a brisk morning walk." },
  "bristle": { meaning: "털을 곤두세우다; 뻣뻣한 털", pos: "v./n.", phonetic: "/ˈbrɪsl/", example: "Toothbrush bristles clean teeth." },
  "brittle": { meaning: "부서지기 쉬운, 깨지기 쉬운", pos: "a.", phonetic: "/ˈbrɪtl/", example: "Dry winter twigs are brittle." },
  "broad": { meaning: "넓은, 광범위한, 포괄적인", pos: "a.", phonetic: "/brɔːd/", example: "A broad vocabulary improves reading." },
  "broadcast": { meaning: "방송하다; 방송, 방영", pos: "v./n.", phonetic: "/ˈbrɔːdkæst/", example: "Broadcast educational English programs." },
  "broaden": { meaning: "넓히다, 확장하다", pos: "v.", phonetic: "/ˈbrɔːdn/", example: "Reading broadens your horizons." },
  "brochure": { meaning: "안내서, 브로슈어, 팜플렛", pos: "n.", phonetic: "/broʊˈʃʊr/", example: "Read the school admission brochure." },
  "bronze": { meaning: "청동, 놋쇠; 청동의", pos: "n./a.", phonetic: "/brɑːnz/", example: "Win an Olympic bronze medal." },
  "brook": { meaning: "개울, 시내; 참다", pos: "n./v.", phonetic: "/brʊk/", example: "Clear water flows in the mountain brook." },
  "broom": { meaning: "빗자루, 비", pos: "n.", phonetic: "/bruːm/", example: "Sweep the classroom floor with a broom." },
  "brother": { meaning: "형제, 형, 남동생, 오빠", pos: "n.", phonetic: "/ˈbrʌðər/", example: "My older brother plays guitar well." },
  "brown": { meaning: "갈색의, 갈색", pos: "a./n.", phonetic: "/braʊn/", example: "A little brown puppy." },
  "bruise": { meaning: "멍; 멍들게 하다", pos: "n./v.", phonetic: "/bruːz/", example: "Ice relieves swelling on a bruise." },
  "brush": { meaning: "솔질하다, 닦다; 솔, 붓", pos: "v./n.", phonetic: "/brʌʃ/", example: "Brush your teeth after meals." },
  "bubble": { meaning: "거품, 방울; 거품이 일다", pos: "n./v.", phonetic: "/ˈbʌbl/", example: "Blow soap bubbles in the sunshine." },
  "bucket": { meaning: "양동이, 버킷", pos: "n.", phonetic: "/ˈbʌkɪt/", example: "A bucket filled with clean soapy water." },
  "bud": { meaning: "싹, 꽃봉오리; 싹트다", pos: "n./v.", phonetic: "/bʌd/", example: "Green buds appear in early spring." },
  "budget": { meaning: "예산; 예산을 세우다", pos: "n./v.", phonetic: "/ˈbʌdʒɪt/", example: "Plan your monthly student budget." },
  "buffet": { meaning: "뷔페; 강타하다", pos: "n./v.", phonetic: "/bəˈfeɪ/", example: "Enjoy a salad bar buffet." },
  "bug": { meaning: "벌레, 곤충, 소프트웨어 오류", pos: "n.", phonetic: "/bʌɡ/", example: "Fix code bugs in computer programming." },
  "builder": { meaning: "건축업자, 시공자", pos: "n.", phonetic: "/ˈbɪldər/", example: "The builder constructed the library." },
  "building": { meaning: "건물, 건축물", pos: "n.", phonetic: "/ˈbɪldɪŋ/", example: "Tall modern city buildings." },
  "bulb": { meaning: "전구, 알뿌리", pos: "n.", phonetic: "/bʌlb/", example: "Edison invented the electric light bulb." },
  "bulk": { meaning: "대부분, 대량, 부피", pos: "n.", phonetic: "/bʌlk/", example: "The bulk of study time was fruitful." },
  "bull": { meaning: "황소", pos: "n.", phonetic: "/bʊl/", example: "Brave bulls in the pasture." },
  "bullet": { meaning: "총알, 탄환", pos: "n.", phonetic: "/ˈbʊlɪt/", example: "Fast as a speeding bullet." },
  "bulletin": { meaning: "게시, 회보, 속보", pos: "n.", phonetic: "/ˈbʊlətɪn/", example: "Check school events on the bulletin board." },
  "bully": { meaning: "괴롭히다; 괴롭히는 자", pos: "v./n.", phonetic: "/ˈbʊli/", example: "Zero tolerance for bullies at school." },
  "bump": { meaning: "부딪치다, 쿵 소리; 혹, 요철", pos: "v./n.", phonetic: "/bʌmp/", example: "Slow down at the road speed bump." },
  "bunch": { meaning: "다발, 송이, 무리", pos: "n.", phonetic: "/bʌntʃ/", example: "A fresh bunch of sweet grapes." },
  "bundle": { meaning: "묶음, 다발; 묶다", pos: "n./v.", phonetic: "/ˈbʌndl/", example: "A bundle of educational flashcards." },
  "bundlepath": { meaning: "번들 파일 경로", pos: "n.", phonetic: "/ˈbʌndl pæθ/", example: "Specify the correct bundlepath." },
  "burden": { meaning: "부담, 짐; 짐을 지우다", pos: "n./v.", phonetic: "/ˈbɜːrdn/", example: "Ease the academic burden through cooperation." },
  "bureau": { meaning: "국, 청, 사무국, 서랍장", pos: "n.", phonetic: "/ˈbjʊroʊ/", example: "The national weather bureau." },
  "bureaucracy": { meaning: "관료제, 관료주의", pos: "n.", phonetic: "/bjʊˈrɑːkrəsi/", example: "Streamline administrative bureaucracy." },
  "burglar": { meaning: "도둑, 빈집털이범", pos: "n.", phonetic: "/ˈbɜːrɡlər/", example: "Security cameras deter burglars." },
  "burglary": { meaning: "가택 침입 절도", pos: "n.", phonetic: "/ˈbɜːrɡləri/", example: "Prevent neighborhood burglary with good locks." },
  "burial": { meaning: "매장, 장례", pos: "n.", phonetic: "/ˈberiəl/", example: "Ancient royal burial mounds." },
  "burn": { meaning: "타다, 불태우다; 화상", pos: "v./n.", phonetic: "/bɜːrn/", example: "Burn calories through brisk walking." },
  "burst": { meaning: "터지다, 폭발하다; 파열", pos: "v./n.", phonetic: "/bɜːrst/", example: "Burst into cheerful laughter." },
  "bury": { meaning: "묻다, 매장하다, 숨기다", pos: "v.", phonetic: "/ˈberi/", example: "Bury a time capsule with classmates." },
  "bus": { meaning: "버스", pos: "n.", phonetic: "/bʌs/", example: "Take the school bus in the morning." },
  "bush": { meaning: "덤불, 관목", pos: "n.", phonetic: "/bʊʃ/", example: "Rose bushes grow in the school garden." },
  "business": { meaning: "사업, 업무, 비즈니스", pos: "n.", phonetic: "/ˈbɪznəs/", example: "Learn global business communication." },
  "businessman": { meaning: "사업가, 기업인", pos: "n.", phonetic: "/ˈbɪznəsmæn/", example: "The innovative tech businessman." },
  "busy": { meaning: "바쁜, 통화 중인", pos: "a.", phonetic: "/ˈbɪzi/", example: "Students are busy preparing for exams." },
  "butcher": { meaning: "정육점 주인, 정육점", pos: "n.", phonetic: "/ˈbʊtʃər/", example: "Buy fresh cuts at the local butcher." },
  "butter": { meaning: "버터", pos: "n.", phonetic: "/ˈbʌtər/", example: "Spread fresh butter on toast." },
  "butterfly": { meaning: "나비, 접영", pos: "n.", phonetic: "/ˈbʌtərflaɪ/", example: "Colorful butterflies flutter among flowers." },
  "button": { meaning: "단추, 버튼", pos: "n.", phonetic: "/ˈbʌtn/", example: "Click the submit button." },
  "buyer": { meaning: "구매자, 바이어", pos: "n.", phonetic: "/ˈbaɪər/", example: "Smart buyers compare prices before buying." },
  "buzz": { meaning: "붕붕거리다, 웅성거리다; 버저음", pos: "v./n.", phonetic: "/bʌz/", example: "Bees buzz around fragrant flowers." },
  "bye": { meaning: "잘 가, 안녕", pos: "interj.", phonetic: "/baɪ/", example: "Say bye to your friends after class." },
  "cabin": { meaning: "오두막, 선실, 기내", pos: "n.", phonetic: "/ˈkæbɪn/", example: "Stay in a cozy wooden cabin." },
  "cabinet": { meaning: "수납장, 내각", pos: "n.", phonetic: "/ˈkæbɪnət/", example: "Store workbooks neatly in the cabinet." },
  "cable": { meaning: "케이블, 밧줄, 전선", pos: "n.", phonetic: "/ˈkeɪbl/", example: "Connect the monitor with an HDMI cable." },
  "cactus": { meaning: "선인장", pos: "n.", phonetic: "/ˈkæktəs/", example: "Cacti thrive in dry deserts." },
  "cafe": { meaning: "카페, 찻집", pos: "n.", phonetic: "/kæˈfeɪ/", example: "Study quietly in the campus cafe." },
  "cafeteria": { meaning: "구내식당, 카페테리아", pos: "n.", phonetic: "/ˌkæfəˈtɪriə/", example: "Eat lunch in the school cafeteria." },
  "cage": { meaning: "새장, 우리; 가두다", pos: "n./v.", phonetic: "/keɪdʒ/", example: "Birds belong in the sky, not in cages." },
  "cake": { meaning: "케이크", pos: "n.", phonetic: "/keɪk/", example: "A delicious strawberry birthday cake." },
  "calamity": { meaning: "재앙, 참사", pos: "n.", phonetic: "/kəˈlæməti/", example: "Aid victims of natural calamities." },
  "calcium": { meaning: "칼슘", pos: "n.", phonetic: "/ˈkælsiəm/", example: "Milk provides rich calcium for bones." },
  "calculate": { meaning: "계산하다, 산출하다", pos: "v.", phonetic: "/ˈkælkjuleɪt/", example: "Calculate your average test scores." },
  "calculation": { meaning: "계산, 산정", pos: "n.", phonetic: "/ˌkælkjuˈleɪʃn/", example: "Double-check math calculations." },
  "calculator": { meaning: "계산기", pos: "n.", phonetic: "/ˈkælkjuleɪtər/", example: "Use a scientific graph calculator." },
  "calendar": { meaning: "달력, 일정표", pos: "n.", phonetic: "/ˈkælɪndər/", example: "Mark important exam dates on the calendar." },
  "calf": { meaning: "송아지, 종아리", pos: "n.", phonetic: "/kæf/", example: "A young calf following its mother." },
  "call": { meaning: "부르다, 전화하다; 부름, 통화", pos: "v./n.", phonetic: "/kɔːl/", example: "Call me whenever you need help." },
  "calligraphy": { meaning: "서예, 캘리그라피", pos: "n.", phonetic: "/kəˈlɪɡrəfi/", example: "Practice beautiful Hangul calligraphy." },
  "calm": { meaning: "차분한, 고요한; 진정시키다", pos: "a./v.", phonetic: "/kɑːm/", example: "Stay calm during examination times." },
  "calmness": { meaning: "평온, 침착", pos: "n.", phonetic: "/ˈkɑːmnəs/", example: "Maintain mental calmness under stress." },
  "calorie": { meaning: "칼로리, 열량", pos: "n.", phonetic: "/ˈkæləri/", example: "Balance daily calorie intake." },
  "camel": { meaning: "낙타", pos: "n.", phonetic: "/ˈkæml/", example: "Camels travel across hot sand dunes." },
  "camera": { meaning: "카메라, 사진기", pos: "n.", phonetic: "/ˈkæmrə/", example: "Take family pictures with a camera." },
  "camp": { meaning: "야영하다, 캠핑하다; 야영지", pos: "v./n.", phonetic: "/kæmp/", example: "Camp in the mountains this weekend." },
  "campaign": { meaning: "캠페인, 운동; 캠페인을 벌이다", pos: "n./v.", phonetic: "/kæmˈpeɪn/", example: "Launch a clean energy campaign." },
  "camper": { meaning: "캠핑객, 야영객", pos: "n.", phonetic: "/ˈkæmpər/", example: "Campers pitched tents near the lake." },
  "campfire": { meaning: "모닥불, 캠프파이어", pos: "n.", phonetic: "/ˈkæmpfaɪər/", example: "Sing cheerful songs around the campfire." },
  "campus": { meaning: "캠퍼스, 교정", pos: "n.", phonetic: "/ˈkæmpəs/", example: "Stroll across the green university campus." },
  "canal": { meaning: "운하, 수로", pos: "n.", phonetic: "/kəˈnæl/", example: "Boats navigate the Panama Canal." },
  "canary": { meaning: "카나리아 (새)", pos: "n.", phonetic: "/kəˈneri/", example: "The yellow canary sings sweetly." },
  "cancel": { meaning: "취소하다, 무효화하다", pos: "v.", phonetic: "/ˈkænsl/", example: "Cancel the meeting due to rain." },
  "cancellation": { meaning: "취소", pos: "n.", phonetic: "/ˌkænsəˈleɪʃn/", example: "Flight cancellation notification." },
  "cancer": { meaning: "암, 게자리", pos: "n.", phonetic: "/ˈkænsər/", example: "Medical research develops cancer cures." },
  "candid": { meaning: "솔직한, 정직한", pos: "a.", phonetic: "/ˈkændɪd/", example: "Give candid and constructive feedback." },
  "candidate": { meaning: "후보자, 지원자", pos: "n.", phonetic: "/ˈkændɪdət/", example: "Vote for the student council candidate." },
  "candle": { meaning: "양초, 촛불", pos: "n.", phonetic: "/ˈkændl/", example: "Light birthday candles on the cake." },
  "candy": { meaning: "사탕, 캔디", pos: "n.", phonetic: "/ˈkændi/", example: "Sweet candy melts in your mouth." },
  "cane": { meaning: "지팡이, 사탕수수", pos: "n.", phonetic: "/keɪn/", example: "Grandfather walks with a wooden cane." },
  "cannon": { meaning: "대포", pos: "n.", phonetic: "/ˈkænən/", example: "Historic iron cannons at the fortress." },
  "canoe": { meaning: "카누; 카누를 타다", pos: "n./v.", phonetic: "/kəˈnuː/", example: "Paddle a canoe down the clear river." },
  "canvas": { meaning: "캔버스, 유화용 화폭", pos: "n.", phonetic: "/ˈkænvəs/", example: "Paint a sunset on the white canvas." },
  "canyon": { meaning: "협곡", pos: "n.", phonetic: "/ˈkænjən/", example: "The vast Grand Canyon in America." },
  "cap": { meaning: "모자, 뚜껑", pos: "n.", phonetic: "/kæp/", example: "Wear a baseball cap in hot sun." },
  "capable": { meaning: "역량 있는, ~할 수 있는", pos: "a.", phonetic: "/ˈkeɪpəbl/", example: "She is capable of solving difficult problems." },
  "capacity": { meaning: "용량, 수용력, 능력", pos: "n.", phonetic: "/kəˈpæsəti/", example: "Expand your brain's memory capacity." },
  "cape": { meaning: "망토, 곶(지형)", pos: "n.", phonetic: "/keɪp/", example: "Cape of Good Hope." },
  "capital": { meaning: "수도, 자본, 대문자; 주요한", pos: "n./a.", phonetic: "/ˈkæpɪtl/", example: "Seoul is the capital of South Korea." },
  "capitalism": { meaning: "자본주의", pos: "n.", phonetic: "/ˈkæpɪtəlɪzəm/", example: "Study market economics and capitalism." },
  "capsule": { meaning: "캡슐, 알약", pos: "n.", phonetic: "/ˈkæpsl/", example: "Swallow a vitamin capsule with water." },
  "captain": { meaning: "선장, 주장, 기장", pos: "n.", phonetic: "/ˈkæptɪn/", example: "The team captain led with enthusiasm." },
  "caption": { meaning: "자막, 설명문, 표제", pos: "n.", phonetic: "/ˈkæpʃn/", example: "Read English subtitles and captions." },
  "captivate": { meaning: "사로잡다, 매혹하다", pos: "v.", phonetic: "/ˈkæptɪveɪt/", example: "The story captivated every student." },
  "captive": { meaning: "포로; 사로잡힌", pos: "n./a.", phonetic: "/ˈkæptɪv/", example: "Rescue captives safely." },
  "capture": { meaning: "포획하다, 포착하다; 포획", pos: "v./n.", phonetic: "/ˈkæptʃər/", example: "Capture beautiful moments on camera." },
  "car": { meaning: "자동차, 승용차", pos: "n.", phonetic: "/kɑːr/", example: "Electric cars produce zero emissions." },
  "carbon": { meaning: "탄소", pos: "n.", phonetic: "/ˈkɑːrbən/", example: "Reduce your ecological carbon footprint." },
  "card": { meaning: "카드, 명함, 엽서", pos: "n.", phonetic: "/kɑːrd/", example: "Send a thank-you card to your teacher." },
  "cardboard": { meaning: "판지, 골판지", pos: "n.", phonetic: "/ˈkɑːrdbɔːrd/", example: "Recycle brown cardboard boxes." },
  "cardiac": { meaning: "심장의", pos: "a.", phonetic: "/ˈkɑːrdiæk/", example: "Aerobic workouts promote cardiac health." },
  "care": { meaning: "돌보다, 신경 쓰다; 보살핌", pos: "v./n.", phonetic: "/ker/", example: "Take care of your health." },
  "career": { meaning: "직업, 경력, 진로", pos: "n.", phonetic: "/kəˈrɪr/", example: "Plan your future career carefully." },
  "careful": { meaning: "조심스러운, 신중한", pos: "a.", phonetic: "/ˈkerfl/", example: "Be careful when crossing the street." },
  "careless": { meaning: "부주의한, 경솔한", pos: "a.", phonetic: "/ˈkerləs/", example: "Avoid careless spelling mistakes." },
  "cargo": { meaning: "화물, 짐", pos: "n.", phonetic: "/ˈkɑːrɡoʊ/", example: "The cargo ship loaded containers." },
  "carpenter": { meaning: "목수", pos: "n.", phonetic: "/ˈkɑːrpəntər/", example: "The carpenter crafted a wooden table." },
  "carpet": { meaning: "카펫, 양탄자", pos: "n.", phonetic: "/ˈkɑːrpɪt/", example: "A soft wool carpet in the living room." },
  "carriage": { meaning: "마차, 객차", pos: "n.", phonetic: "/ˈkærɪdʒ/", example: "A royal horse-drawn carriage." },
  "carrier": { meaning: "운송인, 항공사, 운반체", pos: "n.", phonetic: "/ˈkæriər/", example: "Aircraft carrier in naval defense." },
  "carrot": { meaning: "당근", pos: "n.", phonetic: "/ˈkærət/", example: "Crunchy orange carrots are rich in Vitamin A." },
  "carry": { meaning: "나르다, 지니다, 수행하다", pos: "v.", phonetic: "/ˈkæri/", example: "Carry your school bag with both shoulders." },
  "cart": { meaning: "수레, 쇼핑 카트; 나르다", pos: "n./v.", phonetic: "/kɑːrt/", example: "Push the grocery cart down the aisle." },
  "carton": { meaning: "종이 상자, 곽", pos: "n.", phonetic: "/ˈkɑːrtn/", example: "A carton of fresh milk." },
  "cartoon": { meaning: "만화, 만화영화", pos: "n.", phonetic: "/kɑːrˈtuːn/", example: "Draw funny cartoons in your sketchbook." },
  "carve": { meaning: "조각하다, 새기다, 썰다", pos: "v.", phonetic: "/kɑːrv/", example: "Carve a wooden statue." },
  "cascade": { meaning: "작은 폭포; 폭포처럼 흐르다", pos: "n./v.", phonetic: "/kæˈskeɪd/", example: "Water cascades down the rocky cliff." },
  "cash": { meaning: "현금; 현금화하다", pos: "n./v.", phonetic: "/kæʃ/", example: "Carry a small amount of emergency cash." },
  "cashier": { meaning: "계산원", pos: "n.", phonetic: "/kæˈʃɪr/", example: "Pay the friendly store cashier." },
  "casino": { meaning: "카지노, 도박장", pos: "n.", phonetic: "/kəˈsiːnoʊ/", example: "Tourism casino resorts." },
  "cast": { meaning: "던지다, 배역을 맡기다; 깁스", pos: "v./n.", phonetic: "/kæst/", example: "Cast a vote in school elections." },
  "castle": { meaning: "성, 성곽", pos: "n.", phonetic: "/ˈkæsl/", example: "Visit the historic medieval castle." },
  "casual": { meaning: "격식 없는, 평상시의, 우연한", pos: "a.", phonetic: "/ˈkæʒuəl/", example: "Wear comfortable casual clothes." },
  "cat": { meaning: "고양이", pos: "n.", phonetic: "/kæt/", example: "The cute cat purrs gently." },
  "catastrophe": { meaning: "참사, 재앙", pos: "n.", phonetic: "/kəˈtæstrəfi/", example: "Prevent ecological climate catastrophes." },
  "catch": { meaning: "잡다, 받다, 알아듣다; 잡기", pos: "v./n.", phonetic: "/kætʃ/", example: "Catch the ball with two hands." },
  "category": { meaning: "범주, 카테고리, 부문", pos: "n.", phonetic: "/ˈkætəɡɔːri/", example: "Sort words by part of speech category." },
  "cater": { meaning: "음식을 공급하다, 부응하다", pos: "v.", phonetic: "/ˈkeɪtər/", example: "Cater to diverse student learning needs." },
  "cathedral": { meaning: "대성당", pos: "n.", phonetic: "/kəˈθiːdrəl/", example: "Visit the Gothic cathedral." },
  "cattle": { meaning: "소, 가축", pos: "n.", phonetic: "/ˈkætl/", example: "Cattle graze on the green ranch." },
  "causal": { meaning: "인과 관계의", pos: "a.", phonetic: "/ˈkɔːzl/", example: "Establish a clear causal connection." },
  "cause": { meaning: "원인, 대의명분; 야기하다", pos: "n./v.", phonetic: "/kɔːz/", example: "Identify the root cause of the error." },
  "caution": { meaning: "조심, 주의; 경고하다", pos: "n./v.", phonetic: "/ˈkɔːʃn/", example: "Exercise caution on wet slippery roads." },
  "cautious": { meaning: "신중한, 조심스러운", pos: "a.", phonetic: "/ˈkɔːʃəs/", example: "Be cautious with experimental chemicals." },
  "cave": { meaning: "동굴, 굴", pos: "n.", phonetic: "/keɪv/", example: "Explore the limestone cave." },
  "cavity": { meaning: "충치, 구멍", pos: "n.", phonetic: "/ˈkævəti/", example: "Brush teeth daily to prevent cavities." },
  "cease": { meaning: "중단되다, 그치다", pos: "v.", phonetic: "/siːs/", example: "The heavy rain ceased at noon." },
  "cedar": { meaning: "삼나무, 향나무", pos: "n.", phonetic: "/ˈsiːdər/", example: "A tall fragrant cedar tree." },
  "ceiling": { meaning: "천장, 상한선", pos: "n.", phonetic: "/ˈsiːlɪŋ/", example: "A bright light hangs from the ceiling." },
  "celebrate": { meaning: "축하하다, 기념하다", pos: "v.", phonetic: "/ˈselɪbreɪt/", example: "Celebrate your high vocabulary quiz score." },
  "celebration": { meaning: "축하, 축제, 기념식", pos: "n.", phonetic: "/ˌselɪˈbreɪʃn/", example: "Join the school victory celebration." },
  "celebrity": { meaning: "유명인사, 연예인", pos: "n.", phonetic: "/səˈlebrəti/", example: "A world-renowned celebrity." },
  "celery": { meaning: "셀러리", pos: "n.", phonetic: "/ˈseləri/", example: "Crunchy green celery sticks." },
  "cell": { meaning: "세포, 칸, 전지", pos: "n.", phonetic: "/sel/", example: "Cells are the basic units of life." },
  "cellar": { meaning: "지하실, 저장실", pos: "n.", phonetic: "/ˈselər/", example: "Store vegetables in the cool cellar." },
  "cello": { meaning: "첼로", pos: "n.", phonetic: "/ˈtʃeloʊ/", example: "Play rich bass melodies on the cello." },
  "cellular": { meaning: "세포의, 무선전화의", pos: "a.", phonetic: "/ˈseljələr/", example: "Cellular biology and genetics." },
  "cement": { meaning: "시멘트; 결속시키다", pos: "n./v.", phonetic: "/sɪˈment/", example: "Cement the friendship through shared goals." },
  "cemetery": { meaning: "묘지, 공동묘지", pos: "n.", phonetic: "/ˈseməteri/", example: "Visit the national historical cemetery." },
  "censor": { meaning: "검열하다; 검열관", pos: "v./n.", phonetic: "/ˈsensər/", example: "Censor harmful content for minors." },
  "censure": { meaning: "비난하다, 견책하다; 비난", pos: "v./n.", phonetic: "/ˈsenʃər/", example: "The assembly censured unethical behavior." },
  "census": { meaning: "인구 조사, 센서스", pos: "n.", phonetic: "/ˈsensəs/", example: "The nationwide national population census." },
  "cent": { meaning: "센트 (1달러의 1/100)", pos: "n.", phonetic: "/sent/", example: "One hundred cents make one dollar." },
  "center": { meaning: "중심, 센터; 집중시키다", pos: "n./v.", phonetic: "/ˈsentər/", example: "The community sports center." },
  "central": { meaning: "중심의, 가장 중요한", pos: "a.", phonetic: "/ˈsentrəl/", example: "The central theme of the story." },
  "century": { meaning: "세기, 100년", pos: "n.", phonetic: "/ˈsentʃəri/", example: "The twenty-first century digital era." },
  "cereal": { meaning: "시리얼, 곡물", pos: "n.", phonetic: "/ˈsɪriəl/", example: "Eat a healthy bowl of morning cereal." },
  "ceremony": { meaning: "의식, 식전", pos: "n.", phonetic: "/ˈserəmoʊni/", example: "The school graduation ceremony." },
  "certain": { meaning: "확실한, 특정한", pos: "a.", phonetic: "/ˈsɜːrtn/", example: "I am certain of your upcoming success." },
  "certainly": { meaning: "틀림없이, 분명히", pos: "ad.", phonetic: "/ˈsɜːrtnli/", example: "You will certainly reach your goal." },
  "certainty": { meaning: "확실성, 확신", pos: "n.", phonetic: "/ˈsɜːrtnti/", example: "Knowledge gives intellectual certainty." },
  "certificate": { meaning: "증명서, 자격증", pos: "n.", phonetic: "/sərˈtɪfɪkət/", example: "Receive a course completion certificate." },
  "certify": { meaning: "증명하다, 보증하다", pos: "v.", phonetic: "/ˈsɜːrtɪfaɪ/", example: "Certify student test results." },
  "chain": { meaning: "사슬, 체인, 연쇄; 묶다", pos: "n./v.", phonetic: "/tʃeɪn/", example: "A chain reaction of good deeds." },
  "chair": { meaning: "의자, 의장", pos: "n.", phonetic: "/tʃer/", example: "Please sit down on this chair." },
  "chalk": { meaning: "분필", pos: "n.", phonetic: "/tʃɔːk/", example: "Teachers write on blackboards with chalk." },
  "challenge": { meaning: "도전, 난제; 도전하다", pos: "n./v.", phonetic: "/ˈtʃælɪndʒ/", example: "Overcome every academic challenge." },
  "chamber": { meaning: "방, 회의실, 실", pos: "n.", phonetic: "/ˈtʃeɪmbər/", example: "Debate in the legislative chamber." },
  "champion": { meaning: "챔피언, 우승자, 옹호자", pos: "n.", phonetic: "/ˈtʃæmpiən/", example: "The national spelling bee champion." },
  "championship": { meaning: "선수권 대회, 우승", pos: "n.", phonetic: "/ˈtʃæmpiənʃɪp/", example: "Win the high school soccer championship." },
  "chance": { meaning: "기회, 가능성, 우연; 우연한", pos: "n./a.", phonetic: "/tʃæns/", example: "Take a positive chance to learn." },
  "chancellor": { meaning: "총장, 수상", pos: "n.", phonetic: "/ˈtʃænsələr/", example: "The university chancellor gave a welcome speech." },
  "channel": { meaning: "채널, 수로, 경로", pos: "n.", phonetic: "/ˈtʃænl/", example: "Subscribe to educational English channels." },
  "chaos": { meaning: "혼돈, 혼란", pos: "n.", phonetic: "/ˈkeɪɑːs/", example: "Order emerges out of chaos." },
  "chapel": { meaning: "예배당, 소성당", pos: "n.", phonetic: "/ˈtʃæpl/", example: "The quiet stone chapel on the hill." },
  "chapter": { meaning: "장(책의), 챕터, 시기", pos: "n.", phonetic: "/ˈtʃæptər/", example: "Read Chapter 3 of the textbook." },
  "character": { meaning: "성격, 인물, 문자", pos: "n.", phonetic: "/ˈkærəktər/", example: "Building strong moral character." },
  "characteristic": { meaning: "특징, 특성; 특유의", pos: "n./a.", phonetic: "/ˌkærəktəˈrɪstɪk/", example: "A defining characteristic of success." },
  "characterize": { meaning: "특징짓다, 묘사하다", pos: "v.", phonetic: "/ˈkærəktəraɪz/", example: "His style is characterized by clarity." },
  "charcoal": { meaning: "숯, 목탄", pos: "n.", phonetic: "/ˈtʃɑːrkoʊl/", example: "Draw sketches with black charcoal." },
  "charge": { meaning: "요금, 충전, 책임; 청구하다, 돌격하다", pos: "n./v.", phonetic: "/tʃɑːrdʒ/", example: "Charge your tablet battery fully." },
  "charity": { meaning: "자선, 자선단체, 자비", pos: "n.", phonetic: "/ˈtʃærəti/", example: "Donate books to a children's charity." },
  "charm": { meaning: "매력, 부적; 매혹하다", pos: "n./v.", phonetic: "/tʃɑːrm/", example: "Her bright smile has genuine charm." },
  "charming": { meaning: "매력적인, 사랑스러운", pos: "a.", phonetic: "/ˈtʃɑːrmɪŋ/", example: "A charming historic seaside village." },
  "chart": { meaning: "도표, 차트; 기록하다", pos: "n./v.", phonetic: "/tʃɑːrt/", example: "Track quiz scores on a progress chart." },
  "charter": { meaning: "헌장, 선언서; 전세내다", pos: "n./v.", phonetic: "/ˈtʃɑːrtər/", example: "The United Nations human rights charter." },
  "chase": { meaning: "뒤쫓다, 추적하다; 추적", pos: "v./n.", phonetic: "/tʃeɪs/", example: "Chase your academic dreams courageously." },
  "chat": { meaning: "잡담하다, 채팅하다; 잡담", pos: "v./n.", phonetic: "/tʃæt/", example: "Chat in English with native speakers." },
  "chatter": { meaning: "수다를 떨다; 수다", pos: "v./n.", phonetic: "/ˈtʃætər/", example: "Teeth chatter in freezing cold." },
  "cheap": { meaning: "값싼, 저렴한", pos: "a.", phonetic: "/tʃiːp/", example: "Quality goods at a cheap price." },
  "check": { meaning: "확인하다, 검사하다; 수표, 점검", pos: "v./n.", phonetic: "/tʃek/", example: "Check your answers before submitting." },
  "cheek": { meaning: "뺨, 볼", pos: "n.", phonetic: "/tʃiːk/", example: "Rosy cheeks in cold winter air." },
  "cheer": { meaning: "응원하다, 환호하다; 환호", pos: "v./n.", phonetic: "/tʃɪr/", example: "Cheer loudly for your school team." },
  "cheerful": { meaning: "쾌활한, 명랑한", pos: "a.", phonetic: "/ˈtʃɪrfl/", example: "A cheerful and friendly greeting." },
  "cheese": { meaning: "치즈", pos: "n.", phonetic: "/tʃiːz/", example: "Put melted cheese on the pizza." },
  "chef": { meaning: "요리사, 주방장", pos: "n.", phonetic: "/ʃef/", example: "The executive chef prepares gourmet meals." },
  "chemical": { meaning: "화학의; 화학물질", pos: "a./n.", phonetic: "/ˈkemɪkl/", example: "Chemical reactions produce new compounds." },
  "chemist": { meaning: "화학자, 약사", pos: "n.", phonetic: "/ˈkemɪst/", example: "The research chemist discovered a new element." },
  "chemistry": { meaning: "화학, 교감", pos: "n.", phonetic: "/ˈkemɪstri/", example: "Learn the periodic table in chemistry." },
  "cherish": { meaning: "소중히 여기다, 아끼다", pos: "v.", phonetic: "/ˈtʃerɪʃ/", example: "Cherish every learning opportunity." },
  "cherry": { meaning: "체리, 벚나무", pos: "n.", phonetic: "/ˈtʃeri/", example: "Sweet red cherries on the cake." },
  "chess": { meaning: "체스", pos: "n.", phonetic: "/tʃes/", example: "Play strategic chess against AI." },
  "chest": { meaning: "가슴, 흉부, 큰 상자", pos: "n.", phonetic: "/tʃest/", example: "Take a deep breath and expand your chest." },
  "chew": { meaning: "씹다, 숙고하다", pos: "v.", phonetic: "/tʃuː/", example: "Chew food thoroughly before swallowing." },
  "chicken": { meaning: "닭, 닭고기, 겁쟁이", pos: "n.", phonetic: "/ˈtʃɪkɪn/", example: "Crispy fried chicken." },
  "chief": { meaning: "주요한, 최고의; 우두머리", pos: "a./n.", phonetic: "/tʃiːf/", example: "The chief objective is fluency." },
  "child": { meaning: "아이, 어린이", pos: "n.", phonetic: "/tʃaɪld/", example: "Every child deserves love and education." },
  "childhood": { meaning: "어린 시절, 유년기", pos: "n.", phonetic: "/ˈtʃaɪldhʊd/", example: "Happy memories of childhood." },
  "chilly": { meaning: "쌀쌀한, 냉담한", pos: "a.", phonetic: "/ˈtʃɪli/", example: "Wear a jacket in chilly autumn weather." },
  "chimney": { meaning: "굴뚝", pos: "n.", phonetic: "/ˈtʃɪmni/", example: "Smoke rises from the fireplace chimney." },
  "chin": { meaning: "턱", pos: "n.", phonetic: "/tʃɪn/", example: "Rest your chin thoughtfully on your hand." },
  "chip": { meaning: "조각, 반도체 칩; 이가 빠지다", pos: "n./v.", phonetic: "/tʃɪp/", example: "Silicon microchips power modern computers." },
  "chirp": { meaning: "짹짹 울다; 짹짹거림", pos: "v./n.", phonetic: "/tʃɜːrp/", example: "Birds chirp cheerfully at sunrise." },
  "chivalry": { meaning: "기사도, 예의바름", pos: "n.", phonetic: "/ˈʃɪvəlri/", example: "Uphold ideals of honor and chivalry." },
  "chlorine": { meaning: "염소 (화학원소)", pos: "n.", phonetic: "/ˈklɔːriːn/", example: "Chlorine disinfects swimming pool water." },
  "chocolate": { meaning: "초콜릿", pos: "n.", phonetic: "/ˈtʃɔːklət/", example: "Dark chocolate is delicious." },
  "choice": { meaning: "선택, 선택권; 정선의", pos: "n./a.", phonetic: "/tʃɔɪs/", example: "Make a wise choice for your future." },
  "choir": { meaning: "합창단, 성가대", pos: "n.", phonetic: "/ˈkwaɪər/", example: "Sing in the school youth choir." },
  "choke": { meaning: "숨이 막히다, 질식시키다", pos: "v.", phonetic: "/tʃoʊk/", example: "Chew carefully so you don't choke." },
  "cholesterol": { meaning: "콜레스테롤", pos: "n.", phonetic: "/kəˈlestərɔːl/", example: "Exercise lowers harmful blood cholesterol." },
  "choose": { meaning: "고르다, 선택하다", pos: "v.", phonetic: "/tʃuːz/", example: "Choose the best English definition." },
  "chop": { meaning: "썰다, 자르다; 뼛조각 고기", pos: "v./n.", phonetic: "/tʃɑːp/", example: "Chop fresh vegetables for salad." },
  "chord": { meaning: "화음, 코드", pos: "n.", phonetic: "/kɔːrd/", example: "Play a major chord on the acoustic guitar." },
  "chore": { meaning: "허드렛일, 가사, 집안일", pos: "n.", phonetic: "/tʃɔːr/", example: "Help parents with daily household chores." },
  "chorus": { meaning: "합창, 후렴구; 합창하다", pos: "n./v.", phonetic: "/ˈkɔːrəs/", example: "Sing the catchy chorus of the song." },
  "chronic": { meaning: "만성적인, 장기적인", pos: "a.", phonetic: "/ˈkrɑːnɪk/", example: "Treat chronic fatigue with sound sleep." },
  "chronicle": { meaning: "연대기, 기록; 기록하다", pos: "n./v.", phonetic: "/ˈkrɑːnɪkl/", example: "Chronicles of Korean history." },
  "chronological": { meaning: "연대순의, 시간 순서의", pos: "a.", phonetic: "/ˌkrɑːnəˈlɑːdʒɪkl/", example: "Arrange historical events in chronological order." },
  "church": { meaning: "교회, 성당", pos: "n.", phonetic: "/tʃɜːrtʃ/", example: "The historic stone church." },
  "cigar": { meaning: "시가, 여송연", pos: "n.", phonetic: "/sɪˈɡɑːr/", example: "Smoking cigars is harmful to lungs." },
  "cigarette": { meaning: "담배", pos: "n.", phonetic: "/ˈsɪɡəret/", example: "Avoid smoking cigarettes completely." },
  "cinema": { meaning: "영화관, 영화", pos: "n.", phonetic: "/ˈsɪnəmə/", example: "Watch a blockbuster movie at the cinema." },
  "cinnamon": { meaning: "계피, 시나몬", pos: "n.", phonetic: "/ˈsɪnəmən/", example: "Sprinkle aromatic cinnamon on warm toast." },
  "circle": { meaning: "원, 동그라미, 집단; 돌다", pos: "n./v.", phonetic: "/ˈsɜːrkl/", example: "Draw a perfect circle with a compass." },
  "circuit": { meaning: "회로, 순회, 순환", pos: "n.", phonetic: "/ˈsɜːrkɪt/", example: "Electronic microchip circuits." },
  "circular": { meaning: "원형의, 순환하는; 전단", pos: "a./n.", phonetic: "/ˈsɜːrkjələr/", example: "A circular running track." },
  "circulate": { meaning: "순환하다, 유포하다", pos: "v.", phonetic: "/ˈsɜːrkjəleɪt/", example: "Blood circulates throughout the body." },
  "circulation": { meaning: "순환, 발행 부수", pos: "n.", phonetic: "/ˌsɜːrkjəˈleɪʃn/", example: "Healthy blood circulation." },
  "circumstance": { meaning: "상황, 정황, 형편", pos: "n.", phonetic: "/ˈsɜːrkəmstæns/", example: "Adapt successfully to changing circumstances." },
  "circus": { meaning: "서커스, 곡예단", pos: "n.", phonetic: "/ˈsɜːrkəs/", example: "Acrobats perform thrilling circus stunts." },
  "cite": { meaning: "인용하다, 예로 들다", pos: "v.", phonetic: "/saɪt/", example: "Cite reliable academic sources in essays." },
  "citizen": { meaning: "시민, 국민", pos: "n.", phonetic: "/ˈsɪtɪzn/", example: "Responsible citizens obey public laws." },
  "citizenship": { meaning: "시민권, 시민의식", pos: "n.", phonetic: "/ˈsɪtɪznʃɪp/", example: "Develop strong digital citizenship." },
  "citrus": { meaning: "감귤류, 감귤류 과일", pos: "n./a.", phonetic: "/ˈsɪtrəs/", example: "Citrus fruits like oranges are rich in Vitamin C." },
  "city": { meaning: "도시, 시", pos: "n.", phonetic: "/ˈsɪti/", example: "Seoul is a bustling vibrant city." },
  "civic": { meaning: "시민의, 시의", pos: "a.", phonetic: "/ˈsɪvɪk/", example: "Civic participation in local communities." },
  "civil": { meaning: "시민의, 민간의, 정중한", pos: "a.", phonetic: "/ˈsɪvl/", example: "Protect fundamental civil rights." },
  "civilian": { meaning: "민간인; 민간의", pos: "n./a.", phonetic: "/səˈvɪliən/", example: "Protect innocent civilians during emergencies." },
  "civilization": { meaning: "문명, 개화", pos: "n.", phonetic: "/ˌsɪvələˈzeɪʃn/", example: "Ancient Mesopotamian civilization." },
  "civilize": { meaning: "문명화하다, 교화하다", pos: "v.", phonetic: "/ˈsɪvəlaɪz/", example: "Education civilizes human society." },
  "claim": { meaning: "주장하다, 청구하다; 주장", pos: "v./n.", phonetic: "/kleɪm/", example: "Support your claims with solid evidence." },
  "clamp": { meaning: "고정시키다; 죔쇠, 클램프", pos: "v./n.", phonetic: "/klæmp/", example: "Clamp the wood pieces together tightly." },
  "clan": { meaning: "씨족, 일가, 당파", pos: "n.", phonetic: "/klæn/", example: "Traditional Scottish highland clans." },
  "clap": { meaning: "박수치다; 박수", pos: "v./n.", phonetic: "/klæp/", example: "Clap your hands with the rhythm." },
  "clarification": { meaning: "설명, 해명, 명확화", pos: "n.", phonetic: "/ˌklærəfɪˈkeɪʃn/", example: "Ask the teacher for question clarification." },
  "clarify": { meaning: "명확하게 하다, 분명히 하다", pos: "v.", phonetic: "/ˈklærəfaɪ/", example: "Clarify ambiguous vocabulary definitions." },
  "clarity": { meaning: "명료함, 명확성", pos: "n.", phonetic: "/ˈklærəti/", example: "Write essays with utmost clarity." },
  "clash": { meaning: "충돌하다, 부딪치다; 충돌", pos: "v./n.", phonetic: "/klæʃ/", example: "Avoid scheduling clashes between classes." },
  "clasp": { meaning: "움켜쥐다; 걸쇠, 버클", pos: "v./n.", phonetic: "/klæsp/", example: "Clasp hands warmly in friendship." },
  "class": { meaning: "수업, 반, 계급", pos: "n.", phonetic: "/klæs/", example: "Pay attention during English class." },
  "classic": { meaning: "고전의, 전형적인; 고전", pos: "a./n.", phonetic: "/ˈklæsɪk/", example: "Read classic English literature." },
  "classical": { meaning: "고전주의의, 클래식의", pos: "a.", phonetic: "/ˈklæsɪkl/", example: "Listen to classical Mozart concertos." },
  "classification": { meaning: "분류, 구분", pos: "n.", phonetic: "/ˌklæsɪfɪˈkeɪʃn/", example: "Biological classification of plant species." },
  "classify": { meaning: "분류하다, 구분하다", pos: "v.", phonetic: "/ˈklæsɪfaɪ/", example: "Classify vocabulary into thematic decks." },
  "classmate": { meaning: "학급 친구, 동급생", pos: "n.", phonetic: "/ˈklæsmeɪt/", example: "Help your classmates study." },
  "classroom": { meaning: "교실", pos: "n.", phonetic: "/ˈklæsruːm/", example: "Keep the classroom clean and tidy." },
  "clause": { meaning: "절(문법), 조항", pos: "n.", phonetic: "/klɔːz/", example: "Identify independent and dependent clauses." },
  "claw": { meaning: "발톱; 할퀴다", pos: "n./v.", phonetic: "/klɔː/", example: "Eagles have sharp curved claws." },
  "clay": { meaning: "점토, 찰흙", pos: "n.", phonetic: "/kleɪ/", example: "Shape clay into ceramic bowls." },
  "clean": { meaning: "깨끗한; 청소하다, 닦다", pos: "a./v.", phonetic: "/kliːn/", example: "Clean your study desk every evening." },
  "cleaner": { meaning: "청소기, 세제, 청소부", pos: "n.", phonetic: "/ˈkliːnər/", example: "Use a vacuum cleaner on carpets." },
  "cleanliness": { meaning: "청결, 깔끔함", pos: "n.", phonetic: "/ˈklenlinəs/", example: "Cleanliness is essential for good health." },
  "clear": { meaning: "분명한, 맑은; 치우다", pos: "a./v.", phonetic: "/klɪr/", example: "A clear blue sky without clouds." },
  "clearance": { meaning: "허가, 정리 세일, 간격", pos: "n.", phonetic: "/ˈklɪrəns/", example: "Get official airport security clearance." },
  "clearly": { meaning: "분명히, 명확하게", pos: "ad.", phonetic: "/ˈklɪrli/", example: "Speak clearly and confidently." },
  "clench": { meaning: "이를 악물다, 주먹을 쥐다", pos: "v.", phonetic: "/klentʃ/", example: "Clench your fists with determination." },
  "clergy": { meaning: "성직자들", pos: "n.", phonetic: "/ˈklɜːrdʒi/", example: "The church clergy served the community." },
  "clerk": { meaning: "점원, 사무원, 서기", pos: "n.", phonetic: "/klɜːrk/", example: "Ask the store clerk for directions." },
  "clever": { meaning: "영리한, 똑똑한, 재치 있는", pos: "a.", phonetic: "/ˈklevər/", example: "A clever solution to the problem." },
  "click": { meaning: "클릭하다; 딸깍 소리", pos: "v./n.", phonetic: "/klɪk/", example: "Click on the card to flip it." },
  "client": { meaning: "의뢰인, 고객", pos: "n.", phonetic: "/ˈklaɪənt/", example: "Provide professional advice to clients." },
  "cliff": { meaning: "절벽, 벼랑", pos: "n.", phonetic: "/klɪf/", example: "Waves crash against the rocky cliff." },
  "climate": { meaning: "기후, 풍토, 분위기", pos: "n.", phonetic: "/ˈklaɪmət/", example: "Address global climate change proactively." },
  "climax": { meaning: "클라이맥스, 절정; 절정에 달하다", pos: "n./v.", phonetic: "/ˈklaɪmæks/", example: "The novel reached its dramatic climax." },
  "climb": { meaning: "오르다, 등반하다; 상승", pos: "v./n.", phonetic: "/klaɪm/", example: "Climb the mountain safely." },
  "cling": { meaning: "매달리다, 달라붙다, 고수하다", pos: "v.", phonetic: "/klɪŋ/", example: "Cling to your noble moral values." },
  "clinic": { meaning: "진료소, 클리닉", pos: "n.", phonetic: "/ˈklɪnɪk/", example: "Visit the university health clinic." },
  "clinical": { meaning: "임상의, 객관적인", pos: "a.", phonetic: "/ˈklɪnɪkl/", example: "Conduct rigorous clinical vaccine trials." },
  "clip": { meaning: "클립, 고정핀; 자르다, 고정하다", pos: "n./v.", phonetic: "/klɪp/", example: "Fasten papers together with a paper clip." },
  "cloak": { meaning: "망토; 은폐하다", pos: "n./v.", phonetic: "/kloʊk/", example: "A warm wool cloak in winter." },
  "clock": { meaning: "시계, 벽시계", pos: "n.", phonetic: "/klɑːk/", example: "The clock strikes twelve." },
  "clone": { meaning: "복제하다; 복제 생물", pos: "v./n.", phonetic: "/kloʊn/", example: "Clone plants through stem cuttings." },
  "close": { meaning: "닫다; 가까운, 친밀한", pos: "v./a.", phonetic: "/kloʊz/", example: "Close the classroom window." },
  "closet": { meaning: "벽장, 옷장", pos: "n.", phonetic: "/ˈklɑːzɪt/", example: "Hang winter coats inside the closet." },
  "cloth": { meaning: "천, 직물, 걸레", pos: "n.", phonetic: "/klɔːθ/", example: "Wipe the study table with a damp cloth." },
  "clothes": { meaning: "옷, 의복", pos: "n.", phonetic: "/kloʊðz/", example: "Put on warm winter clothes." },
  "clothing": { meaning: "의류, 옷가지", pos: "n.", phonetic: "/ˈkloʊðɪŋ/", example: "Wear comfortable sportswear clothing." },
  "cloud": { meaning: "구름, 어둠", pos: "n.", phonetic: "/klaʊd/", example: "White clouds float across the blue sky." },
  "clue": { meaning: "단서, 실마리", pos: "n.", phonetic: "/kluː/", example: "Context provides helpful vocabulary clues." },
  "clump": { meaning: "무리, 덩어리; 쿵쾅거리며 걷다", pos: "n./v.", phonetic: "/klʌmp/", example: "A dense clump of bamboo trees." },
  "clumsy": { meaning: "서투른, 어설픈", pos: "a.", phonetic: "/ˈklʌmzi/", example: "Don't worry about clumsy first attempts." },
  "cluster": { meaning: "무리, 군집; 무리를 짓다", pos: "n./v.", phonetic: "/ˈklʌstər/", example: "A cluster of bright stars in the galaxy." },
  "clutch": { meaning: "꽉 쥐다; 클러치, 움켜쥠", pos: "v./n.", phonetic: "/klʌtʃ/", example: "Clutch the victory trophy proudly." },
  "coach": { meaning: "코치, 감독; 지도하다", pos: "n./v.", phonetic: "/koʊtʃ/", example: "The dedicated basketball coach." },
  "coal": { meaning: "석탄", pos: "n.", phonetic: "/koʊl/", example: "Transition from coal to renewable solar." },
  "coalition": { meaning: "연합, 연립 정부", pos: "n.", phonetic: "/ˌkoʊəˈlɪʃn/", example: "A broad coalition for educational reform." },
  "coarse": { meaning: "거친, 굵은, 음탕한", pos: "a.", phonetic: "/kɔːrs/", example: "Coarse sand on the beach." },
  "coast": { meaning: "해안, 연안; 관성으로 달리다", pos: "n./v.", phonetic: "/koʊst/", example: "Drive along the beautiful East Coast." },
  "coastal": { meaning: "해안의, 연안의", pos: "a.", phonetic: "/ˈkoʊstl/", example: "Protect delicate coastal ecosystems." },
  "coat": { meaning: "외투, 코트, 털가죽", pos: "n.", phonetic: "/koʊt/", example: "Wear a thick warm coat in winter." },
  "cocktail": { meaning: "칵테일, 혼합물", pos: "n.", phonetic: "/ˈkɑːkteɪl/", example: "A refreshing non-alcoholic fruit cocktail." },
  "cocoa": { meaning: "코코아, 카카오 가루", pos: "n.", phonetic: "/ˈkoʊkoʊ/", example: "Drink a mug of warm sweet cocoa." },
  "coconut": { meaning: "코코넛", pos: "n.", phonetic: "/ˈkoʊkənʌt/", example: "Fresh coconut water in tropical islands." },
  "code": { meaning: "코드, 암호, 법전; 부호화하다", pos: "n./v.", phonetic: "/koʊd/", example: "Write clean and efficient computer code." },
  "coexist": { meaning: "공존하다", pos: "v.", phonetic: "/ˌkoʊɪɡˈzɪst/", example: "Humans and nature must coexist in peace." },
  "coexistence": { meaning: "공존", pos: "n.", phonetic: "/ˌkoʊɪɡˈzɪstəns/", example: "Promote peaceful cultural coexistence." },
  "coffee": { meaning: "커피", pos: "n.", phonetic: "/ˈkɔːfi/", example: "A warm cup of morning coffee." },
  "cognition": { meaning: "인지, 인식", pos: "n.", phonetic: "/kɑːɡˈnɪʃn/", example: "Language shapes human cognitive thought." },
  "cognitive": { meaning: "인지의, 인식의", pos: "a.", phonetic: "/ˈkɑːɡnətɪv/", example: "Develop cognitive problem-solving skills." },
  "cohesion": { meaning: "결속, 화합, 응집력", pos: "n.", phonetic: "/koʊˈhiːʒn/", example: "Team cohesion leads to victory." },
  "cohesive": { meaning: "결속력 있는, 단결된", pos: "a.", phonetic: "/koʊˈhiːsɪv/", example: "Write a cohesive and logical essay." },
  "coil": { meaning: "코일, 고리; 감다", pos: "n./v.", phonetic: "/kɔɪl/", example: "A copper electrical wire coil." },
  "coin": { meaning: "동전, 주화; 신조어를 만들다", pos: "n./v.", phonetic: "/kɔɪn/", example: "Drop a coin in the savings piggy bank." },
  "coincide": { meaning: "동시에 일어나다, 일치하다", pos: "v.", phonetic: "/ˌkoʊɪnˈsaɪd/", example: "Her birthday coincides with the holiday." },
  "coincidence": { meaning: "우연의 일치", pos: "n.", phonetic: "/koʊˈɪnsɪdəns/", example: "Meeting you here is a wonderful coincidence!" },
  "cold": { meaning: "추운, 차가운; 감기", pos: "a./n.", phonetic: "/koʊld/", example: "Drink hot tea when you catch a cold." },
  "collaboration": { meaning: "협력, 공동 작업", pos: "n.", phonetic: "/kəˌlæbəˈreɪʃn/", example: "Team collaboration brings outstanding results." },
  "collaborative": { meaning: "협력적인, 공동의", pos: "a.", phonetic: "/kəˈlæbəreɪtɪv/", example: "Engage in collaborative study projects." },
  "collapse": { meaning: "붕괴하다, 무너지다; 붕괴", pos: "v./n.", phonetic: "/kəˈlæps/", example: "Never let your study resolve collapse." },
  "collar": { meaning: "깃, 칼라, 목걸이", pos: "n.", phonetic: "/ˈkɑːlər/", example: "Straighten your clean shirt collar." },
  "colleague": { meaning: "동료", pos: "n.", phonetic: "/ˈkɑːliːɡ/", example: "Work harmoniously with fellow colleagues." },
  "collect": { meaning: "수집하다, 모으다", pos: "v.", phonetic: "/kəˈlekt/", example: "Collect useful English idioms daily." },
  "collection": { meaning: "수집품, 모음집", pos: "n.", phonetic: "/kəˈlekʃn/", example: "A rich collection of vocabulary cards." },
  "collective": { meaning: "집단적인, 공동의", pos: "a.", phonetic: "/kəˈlektɪv/", example: "Harness collective student wisdom." },
  "collector": { meaning: "수집가, 징수원", pos: "n.", phonetic: "/kəˈlektər/", example: "An avid historical stamp collector." },
  "college": { meaning: "대학, 단과대학", pos: "n.", phonetic: "/ˈkɑːlɪdʒ/", example: "Prepare diligently for college entrance." },
  "collide": { meaning: "충돌하다, 부딪치다", pos: "v.", phonetic: "/kəˈlaɪd/", example: "Particles collide in particle accelerators." },
  "collision": { meaning: "충돌, 격돌", pos: "n.", phonetic: "/kəˈlɪʒn/", example: "Avoid traffic collisions with careful driving." },
  "colonial": { meaning: "식민지의, 식민지풍의", pos: "a.", phonetic: "/kəˈloʊniəl/", example: "History of European colonial eras." },
  "colony": { meaning: "식민지, 집단, 군체", pos: "n.", phonetic: "/ˈkɑːləni/", example: "An ant colony working together." },
  "color": { meaning: "색, 색깔; 색칠하다", pos: "n./v.", phonetic: "/ˈkʌlər/", example: "What is your favorite color?" },
  "column": { meaning: "기둥, 열(행렬), 칼럼", pos: "n.", phonetic: "/ˈkɑːləm/", example: "Read the weekly educational newspaper column." },
  "columnist": { meaning: "칼럼니스트, 기고가", pos: "n.", phonetic: "/ˈkɑːləmnɪst/", example: "The thoughtful columnist shares insights." },
  "combat": { meaning: "싸우다; 전투, 투쟁", pos: "v./n.", phonetic: "/kəmˈbæt/", example: "Combat stress with physical exercise." },
  "combination": { meaning: "결합, 조합, 암호번호", pos: "n.", phonetic: "/ˌkɑːmbɪˈneɪʃn/", example: "A winning combination of talent and effort." },
  "combine": { meaning: "결합하다, 결합되다", pos: "v.", phonetic: "/kəmˈbaɪn/", example: "Combine reading with daily listening." },
  "comedy": { meaning: "코미디, 희극", pos: "n.", phonetic: "/ˈkɑːmədi/", example: "Laugh at a cheerful comedy play." },
  "comfort": { meaning: "위로하다, 편안하게 하다; 안락", pos: "v./n.", phonetic: "/ˈkʌmfərt/", example: "Comfort a grieving classmate warmly." },
  "comfortable": { meaning: "편안한, 안락한, 쾌적한", pos: "a.", phonetic: "/ˈkʌmftəbl/", example: "A cozy and comfortable study chair." },
  "comic": { meaning: "만화의, 익살스러운; 만화책", pos: "a./n.", phonetic: "/ˈkɑːmɪk/", example: "Read entertaining English comic books." },
  "command": { meaning: "명령하다, 지휘하다; 명령, 구사력", pos: "v./n.", phonetic: "/kəˈmænd/", example: "Have an excellent command of English." },
  "commander": { meaning: "지휘관, 사령관", pos: "n.", phonetic: "/kəˈmændər/", example: "Admiral Yi Sun-sin was a legendary naval commander." },
  "commence": { meaning: "시작되다, 시작하다", pos: "v.", phonetic: "/kəˈmens/", example: "The lecture commences promptly at nine." },
  "commencement": { meaning: "시작, 졸업식", pos: "n.", phonetic: "/kəˈmensmənt/", example: "The university commencement ceremony." },
  "commend": { meaning: "칭찬하다, 추천하다", pos: "v.", phonetic: "/kəˈmend/", example: "The teacher commended his perfect quiz." },
  "comment": { meaning: "논평하다, 언급하다; 논평, 댓글", pos: "v./n.", phonetic: "/ˈkɑːment/", example: "Leave positive constructive comments." },
  "commerce": { meaning: "상업, 무역, 상거래", pos: "n.", phonetic: "/ˈkɑːmɜːrs/", example: "International electronic commerce." },
  "commercial": { meaning: "상업의, 영리적인; 광고", pos: "a./n.", phonetic: "/kəˈmɜːrʃl/", example: "Commercial aircraft transportation." },
  "commission": { meaning: "위원회, 수수료; 의뢰하다", pos: "n./v.", phonetic: "/kəˈmɪʃn/", example: "The public education reform commission." },
  "commit": { meaning: "약속하다, 전념하다, 저지르다", pos: "v.", phonetic: "/kəˈmɪt/", example: "Commit yourself to continuous growth." },
  "commitment": { meaning: "헌신, 전념, 약속", pos: "n.", phonetic: "/kəˈmɪtmənt/", example: "Daily commitment produces lasting mastery." },
  "committee": { meaning: "위원회", pos: "n.", phonetic: "/kəˈmɪti/", example: "The student council planning committee." },
  "commodity": { meaning: "상품, 물품, 원자재", pos: "n.", phonetic: "/kəˈmɑːdəti/", example: "Time is our most valuable commodity." },
  "common": { meaning: "흔한, 공통의, 보통의", pos: "a.", phonetic: "/ˈkɑːmən/", example: "Find common interests with peers." },
  "commonly": { meaning: "흔히, 보통", pos: "ad.", phonetic: "/ˈkɑːmənli/", example: "A commonly used English phrase." },
  "communicate": { meaning: "소통하다, 전달하다", pos: "v.", phonetic: "/kəˈmjuːnɪkeɪt/", example: "Communicate thoughts with precision." },
  "communication": { meaning: "의사소통, 통신", pos: "n.", phonetic: "/kəˌmjuːnɪˈkeɪʃn/", example: "Effective cross-cultural communication." },
  "communicative": { meaning: "의사소통의, 말하기 좋아하는", pos: "a.", phonetic: "/kəˈmjuːnɪkeɪtɪv/", example: "Focus on communicative English fluency." },
  "community": { meaning: "지역사회, 공동체", pos: "n.", phonetic: "/kəˈmjuːnəti/", example: "Support local community projects." },
  "compact": { meaning: "조밀한, 아담한; 압축하다", pos: "a./v.", phonetic: "/kəmˈpækt/", example: "A compact and portable dictionary app." },
  "companion": { meaning: "동반자, 친구", pos: "n.", phonetic: "/kəmˈpænjən/", example: "A loyal study companion on your journey." },
  "companionship": { meaning: "우정, 동반자 관계", pos: "n.", phonetic: "/kəmˈpænjənʃɪp/", example: "Value sincere friendship and companionship." },
  "company": { meaning: "회사, 동행, 친구들", pos: "n.", phonetic: "/ˈkʌmpəni/", example: "Enjoy the good company of classmates." },
  "comparable": { meaning: "비교할 만한, 필적하는", pos: "a.", phonetic: "/ˈkɑːmpərəbl/", example: "Achieve comparable excellence in reading." },
  "comparative": { meaning: "비교의, 상대적인", pos: "a.", phonetic: "/kəmˈpærətɪv/", example: "Comparative study of world languages." },
  "compare": { meaning: "비교하다, 비유하다", pos: "v.", phonetic: "/kəmˈper/", example: "Compare multiple synonyms for exact nuance." },
  "comparison": { meaning: "비교, 대조", pos: "n.", phonetic: "/kəmˈpærɪsn/", example: "Draw a fair comparison between ideas." },
  "compass": { meaning: "나침반, 컴퍼스", pos: "n.", phonetic: "/ˈkʌmpəs/", example: "A compass points to true north." },
  "compassion": { meaning: "동정심, 연민, 자비", pos: "n.", phonetic: "/kəmˈpæʃn/", example: "Show compassion to those in need." },
  "compassionate": { meaning: "인정 많은, 동정심 있는", pos: "a.", phonetic: "/kəmˈpæʃənət/", example: "A warm and compassionate teacher." },
  "compatible": { meaning: "호환되는, 양립할 수 있는", pos: "a.", phonetic: "/kəmˈpætəbl/", example: "Software compatible with all web browsers." },
  "compel": { meaning: "강요하다, 굴복시키다", pos: "v.", phonetic: "/kəmˈpel/", example: "Curiosity compels students to explore." },
  "compelling": { meaning: "설득력 있는, 강력한", pos: "a.", phonetic: "/kəmˈpelɪŋ/", example: "A compelling and logical essay argument." },
  "compensate": { meaning: "보상하다, 변상하다, 보충하다", pos: "v.", phonetic: "/ˈkɑːmpənseɪt/", example: "Hard work compensates for lack of talent." },
  "compensation": { meaning: "보상, 배상금", pos: "n.", phonetic: "/ˌkɑːmpənˈseɪʃn/", example: "Fair compensation for labor." },
  "compete": { meaning: "경쟁하다, 겨루다", pos: "v.", phonetic: "/kəmˈpiːt/", example: "Compete fairly in the speech contest." },
  "competence": { meaning: "역량, 능력, 적격", pos: "n.", phonetic: "/ˈkɑːmpɪtəns/", example: "Build solid linguistic competence." },
  "competent": { meaning: "유능한, 능숙한", pos: "a.", phonetic: "/ˈkɑːmpɪtənt/", example: "Become a highly competent speaker." },
  "competition": { meaning: "경쟁, 대회, 시합", pos: "n.", phonetic: "/ˌkɑːmpəˈtɪʃn/", example: "Enter the national English competition." },
  "competitive": { meaning: "경쟁력 있는, 경쟁적인", pos: "a.", phonetic: "/kəmˈpetətɪv/", example: "Maintain a competitive edge through study." },
  "competitor": { meaning: "경쟁자, 참가자", pos: "n.", phonetic: "/kəmˈpetɪtər/", example: "Respect all contest competitors." },
  "compile": { meaning: "편집하다, 수집하다", pos: "v.", phonetic: "/kəmˈpaɪl/", example: "Compile 3,000 essential vocabulary words." },
  "complain": { meaning: "불평하다, 항의하다", pos: "v.", phonetic: "/kəmˈpleɪn/", example: "Instead of complaining, find solutions." },
  "complaint": { meaning: "불평, 항의, 고소", pos: "n.", phonetic: "/kəmˈpleɪnt/", example: "Resolve customer complaints politely." },
  "complement": { meaning: "보완하다; 보완물, 보어", pos: "v./n.", phonetic: "/ˈkɑːmplɪment/", example: "Vocabulary and grammar complement each other." },
  "complementary": { meaning: "상호 보완적인", pos: "a.", phonetic: "/ˌkɑːmplɪˈmentri/", example: "Complementary skills in teamwork." },
  "complete": { meaning: "완전한, 완료된; 완료하다", pos: "a./v.", phonetic: "/kəmˈpliːt/", example: "Complete 3,000 vocabulary words milestone." },
  "completely": { meaning: "완전히, 전적으로", pos: "ad.", phonetic: "/kəmˈpliːtli/", example: "I completely understand the grammar rule." },
  "completion": { meaning: "완료, 완성", pos: "n.", phonetic: "/kəmˈpliːʃn/", example: "Celebrate the successful completion of the course." },
  "complex": { meaning: "복잡한; 복합체, 콤플렉스", pos: "a./n.", phonetic: "/kəmˈpleks/", example: "Deconstruct complex English sentences." },
  "complexity": { meaning: "복잡성, 복잡함", pos: "n.", phonetic: "/kəmˈpleksəti/", example: "Understand the complexity of languages." },
  "compliance": { meaning: "준수, 따름", pos: "n.", phonetic: "/kəmˈplaɪəns/", example: "Strict compliance with school regulations." },
  "comply": { meaning: "따르다, 준수하다", pos: "v.", phonetic: "/kəmˈplaɪ/", example: "Comply with examination instructions." },
  "component": { meaning: "구성요소, 부품", pos: "n.", phonetic: "/kəmˈpoʊnənt/", example: "Vocabulary is a key component of fluency." },
  "compose": { meaning: "구성하다, 작곡하다, 작문하다", pos: "v.", phonetic: "/kəmˈpoʊz/", example: "Compose a beautiful English essay." },
  "composer": { meaning: "작곡가", pos: "n.", phonetic: "/kəmˈpoʊzər/", example: "Beethoven was a genius classical composer." },
  "composite": { meaning: "합성의, 복합의; 합성물", pos: "a./n.", phonetic: "/kəmˈpɑːzət/", example: "Modern lightweight composite materials." },
  "composition": { meaning: "작문, 구성, 작곡", pos: "n.", phonetic: "/ˌkɑːmpəˈzɪʃn/", example: "Write a creative English composition." },
  "compound": { meaning: "화합물, 복합어; 악화시키다", pos: "n./a./v.", phonetic: "/ˈkɑːmpaʊnd/", example: "Water is a chemical compound of hydrogen and oxygen." },
  "comprehend": { meaning: "이해하다, 파악하다", pos: "v.", phonetic: "/ˌkɑːmprɪˈhend/", example: "Comprehend deep nuances in literature." },
  "comprehension": { meaning: "이해력, 독해", pos: "n.", phonetic: "/ˌkɑːmprɪˈhenʃn/", example: "Practice English reading comprehension." },
  "comprehensive": { meaning: "종합적인, 포괄적인", pos: "a.", phonetic: "/ˌkɑːmprɪˈhensɪv/", example: "A comprehensive 3,000 word dictionary." },
  "compress": { meaning: "압축하다; 압박 붕대", pos: "v./n.", phonetic: "/kəmˈpres/", example: "Compress digital files for sharing." },
  "compression": { meaning: "압축, 요약", pos: "n.", phonetic: "/kəmˈpreʃn/", example: "Data compression algorithms." },
  "compromise": { meaning: "타협하다; 타협, 절충안", pos: "v./n.", phonetic: "/ˈkɑːmprəmaɪz/", example: "Reach a peaceful mutual compromise." },
  "compulsion": { meaning: "강박, 충동, 강요", pos: "n.", phonetic: "/kəmˈpʌlʃn/", example: "Study out of passion, not compulsion." },
  "compulsory": { meaning: "의무적인, 필수의", pos: "a.", phonetic: "/kəmˈpʌlsəri/", example: "Middle school education is compulsory." },
  "computation": { meaning: "계산, 컴퓨터 연산", pos: "n.", phonetic: "/ˌkɑːmpjuˈteɪʃn/", example: "High-speed scientific computation." },
  "compute": { meaning: "계산하다, 산출하다", pos: "v.", phonetic: "/kəmˈpjuːt/", example: "Compute total quiz scores accurately." },
  "computer": { meaning: "컴퓨터", pos: "n.", phonetic: "/kəmˈpjuːtər/", example: "Learn English on your personal computer." },
  "comrade": { meaning: "동료, 동지", pos: "n.", phonetic: "/ˈkɑːmræd/", example: "Trust your faithful study comrades." },
  "conceal": { meaning: "숨기다, 감추다", pos: "v.", phonetic: "/kənˈsiːl/", example: "Never conceal the truth." },
  "concede": { meaning: "인정하다, 양보하다", pos: "v.", phonetic: "/kənˈsiːd/", example: "Concede defeat graciously in games." },
  "conceit": { meaning: "자만심, 자부심", pos: "n.", phonetic: "/kənˈsiːt/", example: "Humility protects against foolish conceit." },
  "conceive": { meaning: "생각해내다, 마음에 품다, 임신하다", pos: "v.", phonetic: "/kənˈsiːv/", example: "Conceive innovative educational ideas." },
  "concentrate": { meaning: "집중하다, 전념하다; 농축물", pos: "v./n.", phonetic: "/ˈkɑːnsntreɪt/", example: "Concentrate deeply on your daily lessons." },
  "concentration": { meaning: "집중, 농도", pos: "n.", phonetic: "/ˌkɑːnsnˈtreɪʃn/", example: "Deep concentration leads to rapid mastery." },
  "concept": { meaning: "개념, 발상", pos: "n.", phonetic: "/ˈkɑːnsept/", example: "Master foundational grammar concepts." },
  "conception": { meaning: "구상, 개념, 수태", pos: "n.", phonetic: "/kənˈsepʃn/", example: "The original conception of the project." },
  "concern": { meaning: "걱정시키다; 걱정, 관심사, 관계", pos: "v./n.", phonetic: "/kənˈsɜːrn/", example: "Student well-being is our chief concern." },
  "concerned": { meaning: "걱정하는, 관련된", pos: "a.", phonetic: "/kənˈsɜːrnd/", example: "Parents are concerned about study habits." },
  "concert": { meaning: "콘서트, 음악회, 협주곡", pos: "n.", phonetic: "/ˈkɑːnsərt/", example: "Attend the school orchestra concert." },
  "concession": { meaning: "양보, 인정, 할인", pos: "n.", phonetic: "/kənˈseʃn/", example: "Make mutual concessions in negotiation." },
  "concise": { meaning: "간결한, 축약된", pos: "a.", phonetic: "/kənˈsaɪs/", example: "Write concise and clear summaries." },
  "conclude": { meaning: "결론을 내리다, 끝내다", pos: "v.", phonetic: "/kənˈkluːd/", example: "Conclude your speech with inspiring words." },
  "conclusion": { meaning: "결론, 결말", pos: "n.", phonetic: "/kənˈkluːʒn/", example: "Draw a logical conclusion from evidence." },
  "concrete": { meaning: "구체적인; 콘크리트", pos: "a./n.", phonetic: "/ˈkɑːnkriːt/", example: "Give concrete examples for each word." },
  "concur": { meaning: "동의하다, 일치하다", pos: "v.", phonetic: "/kənˈkɜːr/", example: "All teachers concurred with the plan." },
  "condemn": { meaning: "비난하다, 규탄하다, 선고하다", pos: "v.", phonetic: "/kənˈdem/", example: "Condemn all forms of bullying." },
  "condensation": { meaning: "응결, 압축", pos: "n.", phonetic: "/ˌkɑːndenˈseɪʃn/", example: "Water vapor forms condensation on glass." },
  "condense": { meaning: "압축하다, 요약하다", pos: "v.", phonetic: "/kənˈdens/", example: "Condense long passages into key points." },
  "condition": { meaning: "조건, 상태; 길들이다", pos: "n./v.", phonetic: "/kənˈdɪʃn/", example: "Stay in peak physical condition." },
  "conduct": { meaning: "수행하다, 지휘하다; 행동", pos: "v./n.", phonetic: "/kənˈdʌkt/", example: "Conduct scientific experiments carefully." },
  "conductor": { meaning: "지휘자, 전도체, 안내원", pos: "n.", phonetic: "/kənˈdʌktər/", example: "The orchestra conductor raised the baton." },
  "cone": { meaning: "원뿔, 솔방울, 콘", pos: "n.", phonetic: "/koʊn/", example: "An ice cream waffle cone." },
  "conference": { meaning: "회의, 학회, 회담", pos: "n.", phonetic: "/ˈkɑːnfərəns/", example: "Attend the international youth conference." },
  "confess": { meaning: "자백하다, 고백하다", pos: "v.", phonetic: "/kənˈfes/", example: "Confess your mistakes honestly." },
  "confession": { meaning: "자백, 고백", pos: "n.", phonetic: "/kənˈfeʃn/", example: "A sincere confession brings peace." },
  "confidence": { meaning: "자신감, 확신, 신뢰", pos: "n.", phonetic: "/ˈkɑːnfɪdəns/", example: "Build speaking confidence through daily quizzes." },
  "confident": { meaning: "자신감 있는, 확신하는", pos: "a.", phonetic: "/ˈkɑːnfɪdənt/", example: "Be confident in your English abilities." },
  "confidential": { meaning: "비밀의, 기밀의", pos: "a.", phonetic: "/ˌkɑːnfɪˈdenʃl/", example: "Protect confidential personal student data." },
  "confine": { meaning: "제한하다, 가두다; 한계", pos: "v./n.", phonetic: "/kənˈfaɪn/", example: "Do not confine yourself to old routines." },
  "confirm": { meaning: "확인하다, 확정하다", pos: "v.", phonetic: "/kənˈfɜːrm/", example: "Confirm your exam registration date." },
  "confirmation": { meaning: "확인, 확증", pos: "n.", phonetic: "/ˌkɑːnfərˈmeɪʃn/", example: "Receive an email confirmation message." },
  "conflict": { meaning: "갈등, 대립; 충돌하다", pos: "n./v.", phonetic: "/ˈkɑːnflɪkt/", example: "Resolve peer conflicts with kindness." },
  "conform": { meaning: "따르다, 순응하다", pos: "v.", phonetic: "/kənˈfɔːrm/", example: "Conform to school safety standards." },
  "conformity": { meaning: "순응, 일치", pos: "n.", phonetic: "/kənˈfɔːrməti/", example: "Balance individuality with social conformity." },
  "confront": { meaning: "직면하다, 맞서다", pos: "v.", phonetic: "/kənˈfrʌnt/", example: "Confront academic challenges head-on." },
  "confrontation": { meaning: "대치, 대립", pos: "n.", phonetic: "/ˌkɑːnfrənˈteɪʃn/", example: "Avoid unnecessary hostile confrontations." },
  "confuse": { meaning: "혼란스럽게 하다, 혼동하다", pos: "v.", phonetic: "/kənˈfjuːz/", example: "Do not confuse similar-sounding words." },
  "confusion": { meaning: "혼란, 당혹", pos: "n.", phonetic: "/kənˈfjuːʒn/", example: "Clear explanations remove all confusion." },
  "congratulate": { meaning: "축하하다", pos: "v.", phonetic: "/kənˈɡrætʃuleɪt/", example: "Congratulate classmates on their achievements." },
  "congratulation": { meaning: "축하, 축하 인사", pos: "n.", phonetic: "/kənˌɡrætʃuˈleɪʃn/", example: "Warm congratulations on reaching 3,000 words!" },
  "congress": { meaning: "의회, 국회, 회의", pos: "n.", phonetic: "/ˈkɑːŋɡrəs/", example: "Pass national educational bills in congress." },
  "conjunction": { meaning: "접속사, 결합", pos: "n.", phonetic: "/kənˈdʒʌŋkʃn/", example: "Conjunctions like 'and', 'but', and 'because'." },
  "connect": { meaning: "연결하다, 이어지다", pos: "v.", phonetic: "/kəˈnekt/", example: "Connect new words to familiar real-life concepts." },
  "connection": { meaning: "연결, 관계, 접속", pos: "n.", phonetic: "/kəˈnekʃn/", example: "Build a strong mental connection." },
  "conscience": { meaning: "양심, 도덕심", pos: "n.", phonetic: "/ˈkɑːnʃəns/", example: "Follow your conscience." },
  "conscious": { meaning: "의식하는, 자각하는", pos: "a.", phonetic: "/ˈkɑːnʃəs/", example: "Be conscious of your impact on others." },
  "consensus": { meaning: "합의, 의견 일치", pos: "n.", phonetic: "/kənˈsensəs/", example: "There is a consensus on this issue." },
  "consequence": { meaning: "결과, 영향", pos: "n.", phonetic: "/ˈkɑːnsəkwens/", example: "Actions have consequences." },
  "conservative": { meaning: "보수적인; 보수주의자", pos: "a./n.", phonetic: "/kənˈsɜːrvətɪv/", example: "He holds conservative views." },
  "considerable": { meaning: "상당한, 많은", pos: "a.", phonetic: "/kənˈsɪdərəbl/", example: "A considerable amount of time was needed." },
  "consist": { meaning: "~으로 구성되다", pos: "v.", phonetic: "/kənˈsɪst/", example: "The team consists of five members." },
  "constant": { meaning: "끊임없는, 일정한", pos: "a.", phonetic: "/ˈkɑːnstənt/", example: "Constant practice leads to mastery." },
  "constitute": { meaning: "구성하다, ~에 해당하다", pos: "v.", phonetic: "/ˈkɑːnstɪtuːt/", example: "Women constitute half the population." },
  "construct": { meaning: "건설하다, 구성하다", pos: "v.", phonetic: "/kənˈstrʌkt/", example: "Workers constructed the bridge in a year." },
  "consult": { meaning: "상의하다, 상담하다", pos: "v.", phonetic: "/kənˈsʌlt/", example: "Consult a doctor if symptoms persist." },
  "consume": { meaning: "소비하다, 소모하다", pos: "v.", phonetic: "/kənˈsuːm/", example: "We consume too much plastic." },
  "contain": { meaning: "포함하다, 담다", pos: "v.", phonetic: "/kənˈteɪn/", example: "This drink contains no sugar." },
  "contemporary": { meaning: "현대의, 동시대의", pos: "a.", phonetic: "/kənˈtempəreri/", example: "Contemporary art challenges tradition." },
  "content": { meaning: "내용, 목차, 만족; 만족하는", pos: "n./a.", phonetic: "/ˈkɑːntent/", example: "The website provides high quality content." },
  "context": { meaning: "맥락, 문맥, 상황", pos: "n.", phonetic: "/ˈkɑːntekst/", example: "Understand words in context." },
  "contract": { meaning: "계약; 수축하다, 계약하다", pos: "n./v.", phonetic: "/ˈkɑːntrækt/", example: "Sign the contract before Friday." },
  "contradict": { meaning: "모순되다, 반박하다", pos: "v.", phonetic: "/ˌkɑːntrəˈdɪkt/", example: "The evidence contradicts his statement." },
  "contrast": { meaning: "대조, 대비; 대조하다", pos: "n./v.", phonetic: "/ˈkɑːntræst/", example: "There is a sharp contrast between them." },
  "contribute": { meaning: "기여하다, 공헌하다", pos: "v.", phonetic: "/kənˈtrɪbjuːt/", example: "Everyone can contribute to society." },
  "controversy": { meaning: "논쟁, 논란", pos: "n.", phonetic: "/ˈkɑːntrəvɜːrsi/", example: "The decision sparked controversy." },
  "convenient": { meaning: "편리한, 간편한", pos: "a.", phonetic: "/kənˈviːniənt/", example: "Online shopping is very convenient." },
  "convention": { meaning: "관례, 협약, 대회", pos: "n.", phonetic: "/kənˈvenʃn/", example: "It is a convention to shake hands." },
  "convert": { meaning: "전환하다, 개조하다", pos: "v.", phonetic: "/kənˈvɜːrt/", example: "Convert energy into useful forms." },
  "convince": { meaning: "확신시키다, 설득하다", pos: "v.", phonetic: "/kənˈvɪns/", example: "She convinced me to join the club." },
  "cook": { meaning: "요리하다; 요리사", pos: "v./n.", phonetic: "/kʊk/", example: "My father loves to cook dinner." },
  "cookie": { meaning: "쿠키, 과자", pos: "n.", phonetic: "/ˈkʊki/", example: "Freshly baked chocolate chip cookies." },
  "cool": { meaning: "시원한, 멋진; 식히다", pos: "a./v.", phonetic: "/kuːl/", example: "Enjoy the cool evening breeze." },
  "cooperate": { meaning: "협력하다, 협동하다", pos: "v.", phonetic: "/koʊˈɑːpəreɪt/", example: "Countries must cooperate on climate issues." },
  "cope": { meaning: "대처하다, 극복하다", pos: "v.", phonetic: "/koʊp/", example: "Learn to cope with stress." },
  "core": { meaning: "핵심, 중심부", pos: "n.", phonetic: "/kɔːr/", example: "Focus on the core of the problem." },
  "corner": { meaning: "모퉁이, 구석, 코너", pos: "n.", phonetic: "/ˈkɔːrnər/", example: "Turn right at the street corner." },
  "correct": { meaning: "맞는, 올바른, 정확한; 바로잡다", pos: "a./v.", phonetic: "/kəˈrekt/", example: "Select the correct English definition." },
  "correspond": { meaning: "일치하다, 서신을 교환하다", pos: "v.", phonetic: "/ˌkɔːrəˈspɑːnd/", example: "Theory must correspond with practice." },
  "council": { meaning: "위원회, 의회", pos: "n.", phonetic: "/ˈkaʊnsl/", example: "The city council approved the plan." },
  "count": { meaning: "세다, 계산하다; 수, 총수", pos: "v./n.", phonetic: "/kaʊnt/", example: "Count the number of correct answers." },
  "country": { meaning: "국가, 나라, 시골", pos: "n.", phonetic: "/ˈkʌntri/", example: "Korea is a beautiful country." },
  "courage": { meaning: "용기, 담력", pos: "n.", phonetic: "/ˈkɜːrɪdʒ/", example: "It takes courage to speak up." },
  "cousin": { meaning: "사촌", pos: "n.", phonetic: "/ˈkʌzn/", example: "Play video games with my cousin." },
  "cow": { meaning: "암소, 소", pos: "n.", phonetic: "/kaʊ/", example: "Cows graze peacefully in the pasture." },
  "crash": { meaning: "충돌, 폭락; 충돌하다", pos: "n./v.", phonetic: "/kræʃ/", example: "The stock market crashed." },
  "create": { meaning: "창조하다, 만들다", pos: "v.", phonetic: "/kriˈeɪt/", example: "Artists create beautiful works." },
  "creature": { meaning: "생물, 동물", pos: "n.", phonetic: "/ˈkriːtʃər/", example: "Every creature deserves respect." },
  "crisis": { meaning: "위기, 위급", pos: "n.", phonetic: "/ˈkraɪsɪs/", example: "The financial crisis affected millions." },
  "criteria": { meaning: "기준, 표준 (복수)", pos: "n.", phonetic: "/kraɪˈtɪriə/", example: "Set clear criteria for evaluation." },
  "critical": { meaning: "비판적인, 중요한, 위독한", pos: "a.", phonetic: "/ˈkrɪtɪkl/", example: "Critical thinking is essential." },
  "crucial": { meaning: "결정적인, 중대한", pos: "a.", phonetic: "/ˈkruːʃl/", example: "Timing is crucial in business." },
  "cultivate": { meaning: "경작하다, 함양하다", pos: "v.", phonetic: "/ˈkʌltɪveɪt/", example: "Cultivate good reading habits." },
  "cup": { meaning: "컵, 잔, 우승컵", pos: "n.", phonetic: "/kʌp/", example: "A cup of warm green tea." },
  "cure": { meaning: "치료하다; 치료, 치유법", pos: "v./n.", phonetic: "/kjʊr/", example: "Scientists seek a cure for cancer." },
  "curiosity": { meaning: "호기심, 궁금증", pos: "n.", phonetic: "/ˌkjʊriˈɑːsəti/", example: "Curiosity drives scientific discovery." },
  "current": { meaning: "현재의; 흐름, 전류", pos: "a./n.", phonetic: "/ˈkɜːrənt/", example: "Current trends indicate growth." },
  "cut": { meaning: "자르다, 베다; 상처", pos: "v./n.", phonetic: "/kʌt/", example: "Cut the paper with safety scissors." },
  "dad": { meaning: "아빠, 아버지", pos: "n.", phonetic: "/dæd/", example: "Dad cooked delicious breakfast." },
  "damage": { meaning: "손상, 피해; 손해를 입히다", pos: "n./v.", phonetic: "/ˈdæmɪdʒ/", example: "Storms caused severe crop damage." },
  "dance": { meaning: "춤추다; 춤, 무용", pos: "v./n.", phonetic: "/dæns/", example: "Dance to cheerful pop music." },
  "danger": { meaning: "위험, 위기", pos: "n.", phonetic: "/ˈdeɪndʒər/", example: "Be aware of road dangers." },
  "dare": { meaning: "감히 ~하다, 도전하다", pos: "v.", phonetic: "/der/", example: "Dare to pursue your biggest dreams." },
  "dark": { meaning: "어두운, 캄캄한; 어둠", pos: "a./n.", phonetic: "/dɑːrk/", example: "The room got completely dark at night." },
  "darkness": { meaning: "어둠, 암흑", pos: "n.", phonetic: "/ˈdɑːrknəs/", example: "Light shines brightest in darkness." },
  "data": { meaning: "자료, 데이터, 정보", pos: "n.", phonetic: "/ˈdeɪtə/", example: "Analyze data with precision." },
  "database": { meaning: "데이터베이스, 자료 기지", pos: "n.", phonetic: "/ˈdeɪtəbeɪs/", example: "The database stores all word entries." },
  "date": { meaning: "날짜, 데이트; 날짜를 적다", pos: "n./v.", phonetic: "/deɪt/", example: "What is today's date?" },
  "daughter": { meaning: "딸", pos: "n.", phonetic: "/ˈdɔːtər/", example: "Parents are deeply proud of their daughter." },
  "day": { meaning: "하루, 날, 낮", pos: "n.", phonetic: "/deɪ/", example: "Have a wonderful productive day!" },
  "dead": { meaning: "죽은, 생명이 없는", pos: "a.", phonetic: "/ded/", example: "Dead autumn leaves fell to the ground." },
  "deadline": { meaning: "마감일, 기한", pos: "n.", phonetic: "/ˈdedlaɪn/", example: "Meet the project deadline." },
  "deal": { meaning: "다루다, 거래하다; 거래", pos: "v./n.", phonetic: "/diːl/", example: "Deal with stress constructively." },
  "dear": { meaning: "친애하는, 소중한", pos: "a.", phonetic: "/dɪr/", example: "Dear friend, thank you for your support." },
  "debate": { meaning: "토론, 논쟁; 토론하다", pos: "n./v.", phonetic: "/dɪˈbeɪt/", example: "Participate in the school debate." },
  "debt": { meaning: "빚, 부채, 은혜", pos: "n.", phonetic: "/det/", example: "Pay off student loan debts." },
  "decade": { meaning: "10년, 10년간", pos: "n.", phonetic: "/ˈdekeɪd/", example: "Technology evolved over the last decade." },
  "decay": { meaning: "부패하다, 쇠퇴하다; 부패", pos: "v./n.", phonetic: "/dɪˈkeɪ/", example: "Brush teeth to prevent tooth decay." },
  "deceive": { meaning: "속이다, 기만하다", pos: "v.", phonetic: "/dɪˈsiːv/", example: "Appearances often deceive." },
  "decent": { meaning: "괜찮은, 품위 있는, 예의 바른", pos: "a.", phonetic: "/ˈdiːsnt/", example: "Earn a decent income." },
  "decide": { meaning: "결정하다, 결심하다", pos: "v.", phonetic: "/dɪˈsaɪd/", example: "Decide your study schedule today." },
  "decision": { meaning: "결정, 결단력", pos: "n.", phonetic: "/dɪˈsɪʒn/", example: "Making decisions takes courage." },
  "declare": { meaning: "선언하다, 공표하다, 신고하다", pos: "v.", phonetic: "/dɪˈkler/", example: "Declare independence from bad habits." },
  "decline": { meaning: "감소하다, 거절하다; 하락", pos: "v./n.", phonetic: "/dɪˈklaɪn/", example: "Prices declined slightly this quarter." },
  "decorate": { meaning: "장식하다, 꾸미다", pos: "v.", phonetic: "/ˈdekəreɪt/", example: "Decorate the classroom for the festival." },
  "decrease": { meaning: "줄이다, 감소하다; 감소", pos: "v./n.", phonetic: "/dɪˈkriːs/", example: "Decrease carbon emissions." },
  "dedicate": { meaning: "바치다, 헌신하다", pos: "v.", phonetic: "/ˈdedɪkeɪt/", example: "Dedicate your youth to learning." },
  "defend": { meaning: "방어하다, 옹호하다", pos: "v.", phonetic: "/dɪˈfend/", example: "Defend your opinion with sound logic." },
  "defense": { meaning: "방어, 수비, 변호", pos: "n.", phonetic: "/dɪˈfens/", example: "Strong defense wins games." },
  "deficit": { meaning: "적자, 부족액, 결손", pos: "n.", phonetic: "/ˈdefɪsɪt/", example: "Reduce the national budget deficit." },
  "define": { meaning: "정의하다, 한정하다", pos: "v.", phonetic: "/dɪˈfaɪn/", example: "Define the term precisely in the dictionary." },
  "definite": { meaning: "명확한, 확정된", pos: "a.", phonetic: "/ˈdefɪnət/", example: "We have a definite study plan." },
  "delay": { meaning: "지연시키다, 미루다; 지연", pos: "v./n.", phonetic: "/dɪˈleɪ/", example: "Never delay what you can do today." },
  "deliberate": { meaning: "의도적인, 신중한; 숙고하다", pos: "a./v.", phonetic: "/dɪˈlɪbərət/", example: "A deliberate choice based on facts." },
  "delicate": { meaning: "섬세한, 연약한, 정교한", pos: "a.", phonetic: "/ˈdelɪkət/", example: "Handle delicate ceramic bowls gently." },
  "delight": { meaning: "기쁨, 즐거움; 기쁘게 하다", pos: "n./v.", phonetic: "/dɪˈlaɪt/", example: "The performance was a pure delight." },
  "deliver": { meaning: "배달하다, 연설하다, 전달하다", pos: "v.", phonetic: "/dɪˈlɪvər/", example: "Deliver a speech on stage." },
  "demand": { meaning: "요구하다; 수요, 요구", pos: "v./n.", phonetic: "/dɪˈmænd/", example: "High demand for artificial intelligence experts." },
  "democracy": { meaning: "민주주의, 민주국가", pos: "n.", phonetic: "/dɪˈmɑːkrəsi/", example: "Democracy values every individual's voice." },
  "demonstrate": { meaning: "입증하다, 시연하다, 시위하다", pos: "v.", phonetic: "/ˈdemənstreɪt/", example: "Demonstrate scientific experiments in lab." },
  "dense": { meaning: "밀집한, 빽빽한, 짙은", pos: "a.", phonetic: "/dens/", example: "Walk through a dense pine forest." },
  "deny": { meaning: "부인하다, 거절하다", pos: "v.", phonetic: "/dɪˈnaɪ/", example: "No one can deny her achievements." },
  "depart": { meaning: "출발하다, 떠나다", pos: "v.", phonetic: "/dɪˈpɑːrt/", example: "The train departs at seven." },
  "department": { meaning: "부서, 학과, 매장", pos: "n.", phonetic: "/dɪˈpɑːrtmənt/", example: "Apply to the English literature department." },
  "depend": { meaning: "의존하다, ~에 달려있다", pos: "v.", phonetic: "/dɪˈpend/", example: "Success depends on persistent effort." },
  "dependent": { meaning: "의존적인, 종속된", pos: "a.", phonetic: "/dɪˈpendənt/", example: "Children are dependent on their parents." },
  "depict": { meaning: "묘사하다, 그리다", pos: "v.", phonetic: "/dɪˈpɪkt/", example: "Paintings depict everyday school life." },
  "deposit": { meaning: "예금하다, 두다; 보증금", pos: "v./n.", phonetic: "/dɪˈpɑːzɪt/", example: "Deposit savings in the bank." },
  "depress": { meaning: "우울하게 하다, 침체시키다", pos: "v.", phonetic: "/dɪˈpres/", example: "Rainy weather depresses some people." },
  "depression": { meaning: "우울증, 불경기", pos: "n.", phonetic: "/dɪˈpreʃn/", example: "The Great Depression lasted a decade." },
  "deprive": { meaning: "빼앗다, 박탈하다", pos: "v.", phonetic: "/dɪˈpraɪv/", example: "Don't deprive yourself of sleep." },
  "derive": { meaning: "끌어내다, 유래하다", pos: "v.", phonetic: "/dɪˈraɪv/", example: "Derive joy from reading good books." },
  "descend": { meaning: "내려오다, 하강하다", pos: "v.", phonetic: "/dɪˈsend/", example: "Descend the mountain before sunset." },
  "describe": { meaning: "묘사하다, 서술하다", pos: "v.", phonetic: "/dɪˈskraɪb/", example: "Describe the picture in English." },
  "deserve": { meaning: "~받을 자격이 있다", pos: "v.", phonetic: "/dɪˈzɜːrv/", example: "Hard workers deserve recognition." },
  "design": { meaning: "디자인, 설계; 설계하다", pos: "n./v.", phonetic: "/dɪˈzaɪn/", example: "Design a clean user interface." },
  "desire": { meaning: "갈망하다, 바라다; 욕구", pos: "v./n.", phonetic: "/dɪˈzaɪər/", example: "She has a strong desire to learn." },
  "desk": { meaning: "책상", pos: "n.", phonetic: "/desk/", example: "Study diligently at your desk." },
  "despair": { meaning: "절망; 절망하다", pos: "n./v.", phonetic: "/dɪˈsper/", example: "Never despair in difficult times." },
  "desperate": { meaning: "절박한, 필사적인", pos: "a.", phonetic: "/ˈdespərət/", example: "Made a desperate attempt to score." },
  "despite": { meaning: "~에도 불구하고", pos: "prep.", phonetic: "/dɪˈspaɪt/", example: "She persevered despite all odds." },
  "destroy": { meaning: "파괴하다, 망치다", pos: "v.", phonetic: "/dɪˈstrɔɪ/", example: "Forest fires destroy wildlife habitats." },
  "destruction": { meaning: "파괴, 파멸", pos: "n.", phonetic: "/dɪˈstrʌkʃn/", example: "Prevent the destruction of nature." },
  "detail": { meaning: "세부사항; 상세히 알리다", pos: "n./v.", phonetic: "/ˈdiːteɪl/", example: "Explain the grammar point in detail." },
  "detect": { meaning: "탐지하다, 알아내다", pos: "v.", phonetic: "/dɪˈtekt/", example: "Detect subtle tone changes." },
  "determine": { meaning: "결정하다, 결심하다", pos: "v.", phonetic: "/dɪˈtɜːrmɪn/", example: "Determine your own life path." },
  "develop": { meaning: "발달하다, 개발하다", pos: "v.", phonetic: "/dɪˈveləp/", example: "Develop strong reading habits." },
  "device": { meaning: "장치, 기기, 수단", pos: "n.", phonetic: "/dɪˈvaɪs/", example: "Smart devices assist learning." },
  "devote": { meaning: "헌신하다, 전념하다", pos: "v.", phonetic: "/dɪˈvoʊt/", example: "Devote one hour to studying daily." },
  "diagram": { meaning: "도표, 도식", pos: "n.", phonetic: "/ˈdaɪəɡræm/", example: "Draw a diagram to explain the concept." },
  "diary": { meaning: "일기, 일기장", pos: "n.", phonetic: "/ˈdaɪəri/", example: "Write in your English diary every day." },
  "differ": { meaning: "다르다, 의견이 다르다", pos: "v.", phonetic: "/ˈdɪfər/", example: "Opinions differ on this matter." },
  "dignity": { meaning: "존엄성, 위엄", pos: "n.", phonetic: "/ˈdɪɡnəti/", example: "Treat everyone with dignity." },
  "dilemma": { meaning: "딜레마, 진퇴양난", pos: "n.", phonetic: "/dɪˈlemə/", example: "She faced a moral dilemma." },
  "dimension": { meaning: "차원, 크기, 측면", pos: "n.", phonetic: "/daɪˈmenʃn/", example: "Consider all dimensions of the problem." },
  "diminish": { meaning: "줄이다, 감소시키다", pos: "v.", phonetic: "/dɪˈmɪnɪʃ/", example: "Nothing can diminish her achievements." },
  "dinner": { meaning: "저녁 식사, 만찬", pos: "n.", phonetic: "/ˈdɪnər/", example: "Eat healthy dinner with your family." },
  "direct": { meaning: "직접적인; 지시하다", pos: "a./v.", phonetic: "/dɪˈrekt/", example: "Give me a direct answer." },
  "dirty": { meaning: "더러운, 지저분한", pos: "a.", phonetic: "/ˈdɜːrti/", example: "Wash your dirty hands with soap." },
  "disaster": { meaning: "재난, 재해, 참사", pos: "n.", phonetic: "/dɪˈzæstər/", example: "The earthquake was a natural disaster." },
  "discipline": { meaning: "규율, 학문; 훈련하다", pos: "n./v.", phonetic: "/ˈdɪsəplɪn/", example: "Self-discipline is key to success." },
  "discover": { meaning: "발견하다, 알아내다", pos: "v.", phonetic: "/dɪˈskʌvər/", example: "Columbus discovered America." },
  "discrimination": { meaning: "차별, 구별", pos: "n.", phonetic: "/dɪˌskrɪmɪˈneɪʃn/", example: "Fight against racial discrimination." },
  "dish": { meaning: "접시, 요리", pos: "n.", phonetic: "/dɪʃ/", example: "Help wash the dishes after dinner." },
  "dismiss": { meaning: "해고하다, 무시하다, 기각하다", pos: "v.", phonetic: "/dɪsˈmɪs/", example: "Don't dismiss their concerns." },
  "display": { meaning: "전시, 표시; 보여주다", pos: "n./v.", phonetic: "/dɪˈspleɪ/", example: "The screen displays the search results." },
  "dispute": { meaning: "분쟁, 논쟁; 이의를 제기하다", pos: "n./v.", phonetic: "/dɪˈspjuːt/", example: "The dispute was resolved in court." },
  "distinct": { meaning: "뚜렷한, 별개의", pos: "a.", phonetic: "/dɪˈstɪŋkt/", example: "Each culture has distinct traditions." },
  "distinguish": { meaning: "구별하다, 분간하다", pos: "v.", phonetic: "/dɪˈstɪŋɡwɪʃ/", example: "Distinguish fact from opinion." },
  "distribute": { meaning: "분배하다, 배포하다", pos: "v.", phonetic: "/dɪˈstrɪbjuːt/", example: "Distribute the resources evenly." },
  "disturb": { meaning: "방해하다, 불안하게 하다", pos: "v.", phonetic: "/dɪˈstɜːrb/", example: "Please do not disturb." },
  "diverse": { meaning: "다양한, 여러 가지의", pos: "a.", phonetic: "/daɪˈvɜːrs/", example: "Diverse opinions enrich discussion." },
  "document": { meaning: "문서, 기록; 기록하다", pos: "n./v.", phonetic: "/ˈdɑːkjumənt/", example: "Document your findings carefully." },
  "dog": { meaning: "개, 강아지", pos: "n.", phonetic: "/dɔːɡ/", example: "A loyal dog wags its tail happily." },
  "doll": { meaning: "인형", pos: "n.", phonetic: "/dɑːl/", example: "A pretty stuffed teddy bear doll." },
  "domestic": { meaning: "국내의, 가정의", pos: "a.", phonetic: "/dəˈmestɪk/", example: "Domestic demand is increasing." },
  "dominate": { meaning: "지배하다, 우위를 차지하다", pos: "v.", phonetic: "/ˈdɑːmɪneɪt/", example: "One company dominates the market." },
  "donate": { meaning: "기부하다, 기증하다", pos: "v.", phonetic: "/ˈdoʊneɪt/", example: "Donate to charity when you can." },
  "door": { meaning: "문, 출입구", pos: "n.", phonetic: "/dɔːr/", example: "Please knock before opening the door." },
  "doubt": { meaning: "의심; 의심하다", pos: "n./v.", phonetic: "/daʊt/", example: "I doubt his sincerity." },
  "dramatic": { meaning: "극적인, 급격한", pos: "a.", phonetic: "/drəˈmætɪk/", example: "A dramatic increase was observed." },
  "draw": { meaning: "그리다, 끌어당기다; 무승부", pos: "v./n.", phonetic: "/drɔː/", example: "Draw a landscape with colored pencils." },
  "dream": { meaning: "꿈꾸다; 꿈, 희망", pos: "v./n.", phonetic: "/driːm/", example: "Follow your dreams with passion." },
  "dress": { meaning: "옷을 입다; 드레스, 옷", pos: "v./n.", phonetic: "/dres/", example: "Wear a neat dress for the ceremony." },
  "drink": { meaning: "마시다; 음료", pos: "v./n.", phonetic: "/drɪŋk/", example: "Drink plenty of water every day." },
  "drive": { meaning: "운전하다, 몰다; 드라이브", pos: "v./n.", phonetic: "/draɪv/", example: "Drive safely on the highway." },
  "dry": { meaning: "마른, 건조한; 말리다", pos: "a./v.", phonetic: "/draɪ/", example: "Dry your wet hair with a towel." },
  "duck": { meaning: "오리; 몸을 웅크리다", pos: "n./v.", phonetic: "/dʌk/", example: "Ducks swim gracefully in the pond." },
  "duration": { meaning: "지속 기간, 기한", pos: "n.", phonetic: "/duˈreɪʃn/", example: "Stay seated for the duration of the flight." },
  "duty": { meaning: "의무, 임무, 관세", pos: "n.", phonetic: "/ˈduːti/", example: "It is our duty to protect nature." },
  "dynamic": { meaning: "역동적인, 활발한", pos: "a.", phonetic: "/daɪˈnæmɪk/", example: "A dynamic and engaging learning environment." },
  "eager": { meaning: "열망하는, 간절한", pos: "a.", phonetic: "/ˈiːɡər/", example: "Students are eager to learn new words." },
  "ear": { meaning: "귀, 청력, 이삭", pos: "n.", phonetic: "/ɪr/", example: "Listen with an attentive ear." },
  "early": { meaning: "일찍, 이른; 일찍이", pos: "a./ad.", phonetic: "/ˈɜːrli/", example: "The early bird catches the worm." },
  "earn": { meaning: "벌다, 얻다, 획득하다", pos: "v.", phonetic: "/ɜːrn/", example: "Earn praise for diligent study." },
  "earth": { meaning: "지구, 땅, 흙", pos: "n.", phonetic: "/ɜːrθ/", example: "Earth is the third planet from the Sun." },
  "earthquake": { meaning: "지진", pos: "n.", phonetic: "/ˈɜːrθkweɪk/", example: "Buildings were reinforced against earthquakes." },
  "ease": { meaning: "완화하다; 편안함, 쉬움", pos: "v./n.", phonetic: "/iːz/", example: "Ease test anxiety with deep breaths." },
  "east": { meaning: "동쪽, 동부; 동쪽의", pos: "n./a.", phonetic: "/iːst/", example: "The sun rises in the east." },
  "easy": { meaning: "쉬운, 수월한, 편안한", pos: "a.", phonetic: "/ˈiːzi/", example: "Practice makes difficult tasks easy." },
  "eat": { meaning: "먹다, 식사하다", pos: "v.", phonetic: "/iːt/", example: "Eat balanced and nutritious meals." },
  "echo": { meaning: "메아리치다; 메아리, 울림", pos: "v./n.", phonetic: "/ˈekoʊ/", example: "Her voice echoed through the canyon." },
  "ecological": { meaning: "생태계의, 친환경적인", pos: "a.", phonetic: "/ˌiːkəˈlɑːdʒɪkl/", example: "Maintain ecological balance in nature." },
  "ecology": { meaning: "생태학, 생태 환경", pos: "n.", phonetic: "/iˈkɑːlədʒi/", example: "Study ecological systems." },
  "economy": { meaning: "경제, 절약", pos: "n.", phonetic: "/ɪˈkɑːnəmi/", example: "A thriving national economy." },
  "ecosystem": { meaning: "생태계", pos: "n.", phonetic: "/ˈiːkoʊsɪstəm/", example: "Protect fragile forest ecosystems." },
  "edge": { meaning: "가장자리, 우위, 날", pos: "n.", phonetic: "/edʒ/", example: "Vocabulary gives you an academic edge." },
  "edit": { meaning: "편집하다, 수정하다", pos: "v.", phonetic: "/ˈedɪt/", example: "Edit your essay before submitting." },
  "edition": { meaning: "판, 개정판, 호", pos: "n.", phonetic: "/ɪˈdɪʃn/", example: "The revised textbook edition." },
  "educate": { meaning: "교육하다, 가르치다", pos: "v.", phonetic: "/ˈedʒukeɪt/", example: "Educate future global leaders." },
  "effective": { meaning: "효과적인, 유효한", pos: "a.", phonetic: "/ɪˈfektɪv/", example: "Flashcards are an effective memorization tool." },
  "efficient": { meaning: "효율적인, 능률적인", pos: "a.", phonetic: "/ɪˈfɪʃnt/", example: "Adopt an efficient study schedule." },
  "effort": { meaning: "노력, 수고", pos: "n.", phonetic: "/ˈefərt/", example: "Consistent effort yields excellence." },
  "egg": { meaning: "달걀, 계란, 알", pos: "n.", phonetic: "/eɡ/", example: "Boil an egg for breakfast." },
  "elaborate": { meaning: "정교한; 상술하다", pos: "a./v.", phonetic: "/ɪˈlæbərət/", example: "Elaborate on your hypothesis." },
  "elect": { meaning: "선출하다; 당선된", pos: "v./a.", phonetic: "/ɪˈlekt/", example: "Elect the class president." },
  "electric": { meaning: "전기의, 전자의", pos: "a.", phonetic: "/ɪˈlektrɪk/", example: "Ride an electric bicycle." },
  "elegant": { meaning: "우아한, 품격 있는", pos: "a.", phonetic: "/ˈelɪɡənt/", example: "An elegant and concise math solution." },
  "element": { meaning: "요소, 성분, 원소", pos: "n.", phonetic: "/ˈelɪmənt/", example: "Practice is an essential element of mastery." },
  "elementary": { meaning: "초보의, 기초의, 초등학교의", pos: "a.", phonetic: "/ˌelɪˈmentri/", example: "Elementary English principles." },
  "elephant": { meaning: "코끼리", pos: "n.", phonetic: "/ˈelɪfənt/", example: "Elephants have long trunks." },
  "eliminate": { meaning: "제거하다, 없애다", pos: "v.", phonetic: "/ɪˈlɪmɪneɪt/", example: "Eliminate distractions while studying." },
  "embarrass": { meaning: "당황하게 하다", pos: "v.", phonetic: "/ɪmˈbærəs/", example: "Don't be embarrassed by mispronouncing words." },
  "embrace": { meaning: "껴안다, 받아들이다, 포용하다", pos: "v.", phonetic: "/ɪmˈbreɪs/", example: "Embrace diversity in society." },
  "emerge": { meaning: "나타나다, 부상하다", pos: "v.", phonetic: "/ɪˈmɜːrdʒ/", example: "New technologies emerge daily." },
  "emergency": { meaning: "비상사태, 응급", pos: "n.", phonetic: "/iˈmɜːrdʒənsi/", example: "Call 119 in an emergency." },
  "emission": { meaning: "배출, 방출", pos: "n.", phonetic: "/ɪˈmɪʃn/", example: "Reduce carbon emissions now." },
  "emotion": { meaning: "감정, 정서", pos: "n.", phonetic: "/ɪˈmoʊʃn/", example: "Music expresses human emotion." },
  "empathy": { meaning: "공감, 감정이입", pos: "n.", phonetic: "/ˈempəθi/", example: "Show deep empathy for others." },
  "emphasize": { meaning: "강조하다, 역설하다", pos: "v.", phonetic: "/ˈemfəsaɪz/", example: "Emphasize daily review for memory retention." },
  "empire": { meaning: "제국, 거대 기업", pos: "n.", phonetic: "/ˈempaɪər/", example: "The history of the Roman Empire." },
  "employ": { meaning: "고용하다, 이용하다", pos: "v.", phonetic: "/ɪmˈplɔɪ/", example: "Employ active reading strategies." },
  "empower": { meaning: "권한을 주다, 힘을 북돋우다", pos: "v.", phonetic: "/ɪmˈpaʊər/", example: "Education empowers youth to build the future." },
  "empty": { meaning: "비어 있는; 비우다", pos: "a./v.", phonetic: "/ˈempti/", example: "An empty glass on the table." },
  "enable": { meaning: "~할 수 있게 하다, 가능하게 하다", pos: "v.", phonetic: "/ɪˈneɪbl/", example: "Education enables social progress." },
  "encoding": { meaning: "인코딩, 부호화, 문자 부호 체계", pos: "n.", phonetic: "/ɪnˈkoʊdɪŋ/", example: "Use UTF-8 encoding for Korean text." },
  "encounter": { meaning: "우연히 만나다, 맞닥뜨리다; 만남", pos: "v./n.", phonetic: "/ɪnˈkaʊntər/", example: "Encounter new idioms in context." },
  "encourage": { meaning: "격려하다, 장려하다", pos: "v.", phonetic: "/ɪnˈkɜːrɪdʒ/", example: "Parents encourage their children." },
  "end": { meaning: "끝나다; 끝, 종말, 목적", pos: "v./n.", phonetic: "/end/", example: "The movie ends happily." },
  "endure": { meaning: "견디다, 참다, 지속되다", pos: "v.", phonetic: "/ɪnˈdʊr/", example: "Endure hardships to achieve your dreams." },
  "energetic": { meaning: "활동적인, 활기찬", pos: "a.", phonetic: "/ˌenərˈdʒetɪk/", example: "Energetic students active in sports." },
  "energy": { meaning: "에너지, 활력, 기운", pos: "n.", phonetic: "/ˈenərdʒi/", example: "Solar energy is renewable." },
  "enforce": { meaning: "집행하다, 강제하다", pos: "v.", phonetic: "/ɪnˈfɔːrs/", example: "Enforce traffic safety laws." },
  "engage": { meaning: "참여하다, 끌어들이다, 약혼하다", pos: "v.", phonetic: "/ɪnˈɡeɪdʒ/", example: "Engage actively in class discussions." },
  "engine": { meaning: "엔진, 기관, 동력기", pos: "n.", phonetic: "/ˈendʒɪn/", example: "Start the car engine smoothly." },
  "enhance": { meaning: "향상시키다, 높이다", pos: "v.", phonetic: "/ɪnˈhæns/", example: "Quizzes enhance vocabulary recall speed." },
  "enjoy": { meaning: "즐기다, 누리다", pos: "v.", phonetic: "/ɪnˈdʒɔɪ/", example: "Enjoy learning English every single day." },
  "enlighten": { meaning: "계몽하다, 이해시키다", pos: "v.", phonetic: "/ɪnˈlaɪtn/", example: "Great books enlighten the human mind." },
  "enormous": { meaning: "거대한, 막대한", pos: "a.", phonetic: "/ɪˈnɔːrməs/", example: "An enormous amount of information." },
  "ensure": { meaning: "보장하다, 확실하게 하다", pos: "v.", phonetic: "/ɪnˈʃʊr/", example: "Ensure that all answers are filled." },
  "enterprise": { meaning: "기업, 진취성, 기획", pos: "n.", phonetic: "/ˈentərpraɪz/", example: "Innovative green tech enterprise." },
  "entertain": { meaning: "즐겁게 하다, 대접하다", pos: "v.", phonetic: "/ˌentərˈteɪn/", example: "The movie entertained the whole family." },
  "enthusiasm": { meaning: "열정, 열의, 열광", pos: "n.", phonetic: "/ɪnˈθuːziæzəm/", example: "Learn English with genuine enthusiasm." },
  "entire": { meaning: "전체의, 온전한", pos: "a.", phonetic: "/ɪnˈtaɪər/", example: "Read the entire chapter." },
  "environment": { meaning: "환경, 주위", pos: "n.", phonetic: "/ɪnˈvaɪrənmənt/", example: "Protect the global environment." },
  "epic": { meaning: "서사시; 서사적인, 웅장한", pos: "n./a.", phonetic: "/ˈepɪk/", example: "An epic adventure novel." },
  "episode": { meaning: "일화, 에피소드, 사건", pos: "n.", phonetic: "/ˈepɪsoʊd/", example: "A memorable episode from school." },
  "equal": { meaning: "동등한, 평등한; 같다", pos: "a./v.", phonetic: "/ˈiːkwəl/", example: "All citizens have equal rights." },
  "equality": { meaning: "평등, 균등", pos: "n.", phonetic: "/iˈkwɑːləti/", example: "Strive for educational gender equality." },
  "equip": { meaning: "갖추다, 장비하다", pos: "v.", phonetic: "/ɪˈkwɪp/", example: "Equip classrooms with digital projectors." },
  "equivalent": { meaning: "동등한, 상응하는; 상당어", pos: "a./n.", phonetic: "/ɪˈkwɪvələnt/", example: "Find the Korean equivalent meaning." },
  "era": { meaning: "시대, 연대", pos: "n.", phonetic: "/ˈɪrə/", example: "We live in the artificial intelligence era." },
  "erode": { meaning: "침식하다, 부식되다, 갉아먹다", pos: "v.", phonetic: "/ɪˈroʊd/", example: "Waves erode the rocky shoreline." },
  "error": { meaning: "오류, 실수, 에러", pos: "n.", phonetic: "/ˈerər/", example: "Correct grammar errors promptly." },
  "escape": { meaning: "탈출하다, 벗어나다; 탈출", pos: "v./n.", phonetic: "/ɪˈskeɪp/", example: "Escape from daily routine." },
  "essence": { meaning: "본질, 정수, 진수", pos: "n.", phonetic: "/ˈesns/", example: "Curiosity is the essence of science." },
  "essential": { meaning: "필수적인, 본질적인; 핵심", pos: "a./n.", phonetic: "/ɪˈsenʃl/", example: "Vocabulary is essential for reading comprehension." },
  "establish": { meaning: "설립하다, 확립하다", pos: "v.", phonetic: "/ɪˈstæblɪʃ/", example: "Establish good study habits early." },
  "estimate": { meaning: "추정하다, 평가하다; 견적", pos: "v./n.", phonetic: "/ˈestɪmeɪt/", example: "Estimate the time required." },
  "ethical": { meaning: "윤리적인, 도덕적인", pos: "a.", phonetic: "/ˈeθɪkl/", example: "Make ethical decisions in business." },
  "etiquette": { meaning: "예의범절, 에티켓", pos: "n.", phonetic: "/ˈetɪket/", example: "Follow polite digital chat etiquette." },
  "evaluate": { meaning: "평가하다, 감정하다", pos: "v.", phonetic: "/ɪˈvæljueɪt/", example: "Evaluate your study progress weekly." },
  "evening": { meaning: "저녁, 밤", pos: "n.", phonetic: "/ˈiːvnɪŋ/", example: "Rest peacefully in the evening." },
  "event": { meaning: "사건, 행사, 경기 종목", pos: "n.", phonetic: "/ɪˈvent/", example: "The school hosted an annual sports event." },
  "every": { meaning: "모든, 매~", pos: "a.", phonetic: "/ˈevri/", example: "Every student can achieve success." },
  "evidence": { meaning: "증거, 근거", pos: "n.", phonetic: "/ˈevɪdəns/", example: "The evidence supports the theory." },
  "evident": { meaning: "분명한, 명백한", pos: "a.", phonetic: "/ˈevɪdənt/", example: "Her academic improvement is evident." },
  "evolution": { meaning: "진화, 발전, 전개", pos: "n.", phonetic: "/ˌevəˈluːʃn/", example: "Darwin's theory of evolution." },
  "evolve": { meaning: "진화하다, 발전하다", pos: "v.", phonetic: "/ɪˈvɑːlv/", example: "Languages evolve over centuries." },
  "exact": { meaning: "정확한, 정밀한", pos: "a.", phonetic: "/ɪɡˈzækt/", example: "Check the exact spelling." },
  "exaggerate": { meaning: "과장하다, 부풀리다", pos: "v.", phonetic: "/ɪɡˈzædʒəreɪt/", example: "Don't exaggerate your achievements." },
  "exam": { meaning: "시험, 검사, 진찰", pos: "n.", phonetic: "/ɪɡˈzæm/", example: "Prepare thoroughly for the final exam." },
  "examine": { meaning: "조사하다, 검사하다, 시험하다", pos: "v.", phonetic: "/ɪɡˈzæmɪn/", example: "Examine the sentence structure carefully." },
  "exceed": { meaning: "초과하다, 넘어서다", pos: "v.", phonetic: "/ɪkˈsiːd/", example: "Do not exceed the word count limit." },
  "excellent": { meaning: "우수한, 훌륭한", pos: "a.", phonetic: "/ˈeksələnt/", example: "An excellent test score." },
  "exception": { meaning: "예외, 제외", pos: "n.", phonetic: "/ɪkˈsepʃn/", example: "There is no exception to the rule." },
  "exchange": { meaning: "교환하다, 환전하다; 교환", pos: "v./n.", phonetic: "/ɪksˈtʃeɪndʒ/", example: "Exchange ideas with peers." },
  "excite": { meaning: "흥분시키다, 자극하다", pos: "v.", phonetic: "/ɪkˈsaɪt/", example: "Exciting science experiments." },
  "exclude": { meaning: "제외하다, 배제하다", pos: "v.", phonetic: "/ɪkˈskluːd/", example: "Exclude irrelevant options." },
  "exemplary": { meaning: "모범적인, 본보기가 되는", pos: "a.", phonetic: "/ɪɡˈzempləri/", example: "An exemplary student role model." },
  "exercise": { meaning: "운동, 연습; 운동하다", pos: "n./v.", phonetic: "/ˈeksərsaɪz/", example: "Regular exercise improves health." },
  "exhaust": { meaning: "기진맥진하게 만들다, 고갈시키다; 배기가스", pos: "v./n.", phonetic: "/ɪɡˈzɔːst/", example: "After studying, she felt exhausted." },
  "exhibit": { meaning: "전시하다; 전시회", pos: "v./n.", phonetic: "/ɪɡˈzɪbɪt/", example: "The gallery exhibits modern paintings." },
  "exist": { meaning: "존재하다, 실재하다", pos: "v.", phonetic: "/ɪɡˈzɪst/", example: "Life may exist on other planets." },
  "expand": { meaning: "확장하다, 넓히다, 팽창하다", pos: "v.", phonetic: "/ɪkˈspænd/", example: "Expand your vocabulary to 3,000 words." },
  "expect": { meaning: "기대하다, 예상하다", pos: "v.", phonetic: "/ɪkˈspekt/", example: "We expect good results." },
  "expense": { meaning: "비용, 지출", pos: "n.", phonetic: "/ɪkˈspens/", example: "Cut unnecessary expenses." },
  "experiment": { meaning: "실험; 실험하다", pos: "n./v.", phonetic: "/ɪkˈsperɪmənt/", example: "The experiment proved the hypothesis." },
  "expert": { meaning: "전문가; 전문적인", pos: "n./a.", phonetic: "/ˈekspɜːrt/", example: "Consult an expert on the topic." },
  "explain": { meaning: "설명하다, 해명하다", pos: "v.", phonetic: "/ɪkˈspleɪn/", example: "Explain the concept simply." },
  "explicit": { meaning: "명백한, 분명한", pos: "a.", phonetic: "/ɪkˈsplɪsɪt/", example: "Give explicit instructions." },
  "exploit": { meaning: "이용하다, 착취하다; 위업", pos: "v./n.", phonetic: "/ɪkˈsplɔɪt/", example: "Don't exploit workers unfairly." },
  "explore": { meaning: "탐구하다, 탐험하다", pos: "v.", phonetic: "/ɪkˈsplɔːr/", example: "Explore new English reading materials." },
  "expose": { meaning: "노출시키다, 폭로하다", pos: "v.", phonetic: "/ɪkˈspoʊz/", example: "Don't expose skin to strong sun." },
  "expressive": { meaning: "표현력이 풍부한", pos: "a.", phonetic: "/ɪkˈspresɪv/", example: "Use expressive and vivid adjectives." },
  "exquisite": { meaning: "매우 아름다운, 정교한", pos: "a.", phonetic: "/ɪkˈskwɪzɪt/", example: "An exquisite traditional ceramic vase." },
  "extend": { meaning: "연장하다, 확대하다", pos: "v.", phonetic: "/ɪkˈstend/", example: "Extend the deadline by one week." },
  "extensive": { meaning: "광범위한, 대규모의", pos: "a.", phonetic: "/ɪkˈstensɪv/", example: "Extensive research was conducted." },
  "extent": { meaning: "정도, 범위", pos: "n.", phonetic: "/ɪkˈstent/", example: "To a great extent, I agree with you." },
  "external": { meaning: "외부의, 외면의", pos: "a.", phonetic: "/ɪkˈstɜːrnl/", example: "External factors affect performance." },
  "extraordinary": { meaning: "비범한, 놀라운", pos: "a.", phonetic: "/ɪkˈstrɔːrdəneri/", example: "She has extraordinary talent." },
  "extreme": { meaning: "극도의, 극단적인", pos: "a.", phonetic: "/ɪkˈstriːm/", example: "Avoid extreme temperatures." },
  "eye": { meaning: "눈, 시력, 안목", pos: "n.", phonetic: "/aɪ/", example: "Rest your eyes after reading." },
  "fabric": { meaning: "직물, 천, 구조", pos: "n.", phonetic: "/ˈfæbrɪk/", example: "Cotton is a comfortable fabric." },
  "fabulous": { meaning: "멋진, 엄청난, 기막힌", pos: "a.", phonetic: "/ˈfæbjələs/", example: "You did a fabulous job on the quiz!" },
  "face": { meaning: "얼굴, 표면; 직면하다", pos: "n./v.", phonetic: "/feɪs/", example: "A warm smile on her face." },
  "facilitate": { meaning: "용이하게 하다, 촉진하다", pos: "v.", phonetic: "/fəˈsɪlɪteɪt/", example: "Digital tools facilitate learning." },
  "factor": { meaning: "요인, 요소, 인수", pos: "n.", phonetic: "/ˈfæktər/", example: "Sleep is a key factor in health." },
  "fade": { meaning: "바래다, 희미해지다, 사라지다", pos: "v.", phonetic: "/feɪd/", example: "Memories fade without review." },
  "failure": { meaning: "실패, 결함", pos: "n.", phonetic: "/ˈfeɪljər/", example: "Failure is a stepping stone to success." },
  "faith": { meaning: "신념, 믿음, 신앙", pos: "n.", phonetic: "/feɪθ/", example: "Have faith in your abilities." },
  "faithful": { meaning: "충실한, 신의 있는", pos: "a.", phonetic: "/ˈfeɪθfl/", example: "A faithful friend who always supports you." },
  "fake": { meaning: "가짜의, 위조의; 모조품", pos: "a./n.", phonetic: "/feɪk/", example: "Beware of fake news on social media." },
  "fall": { meaning: "떨어지다, 넘어지다; 가을, 낙하", pos: "v./n.", phonetic: "/fɔːl/", example: "Leaves fall in autumn." },
  "fame": { meaning: "명성, 평판", pos: "n.", phonetic: "/feɪm/", example: "She achieved worldwide fame." },
  "familiar": { meaning: "친숙한, 익숙한", pos: "a.", phonetic: "/fəˈmɪliər/", example: "Become familiar with common root words." },
  "family": { meaning: "가족, 가정", pos: "n.", phonetic: "/ˈfæməli/", example: "Spend quality time with family." },
  "famine": { meaning: "기근, 기아", pos: "n.", phonetic: "/ˈfæmɪn/", example: "Send aid to famine-struck regions." },
  "famous": { meaning: "유명한, 잘 알려진", pos: "a.", phonetic: "/ˈfeɪməs/", example: "A world-famous scientist." },
  "fan": { meaning: "팬, 부채, 선풍기", pos: "n.", phonetic: "/fæn/", example: "A loyal fan of soccer." },
  "farm": { meaning: "농장; 농사짓다", pos: "n./v.", phonetic: "/fɑːrm/", example: "Grow fresh apples on the farm." },
  "fascinate": { meaning: "매혹하다, 사로잡다", pos: "v.", phonetic: "/ˈfæsɪneɪt/", example: "Astronomy fascinates curious young minds." },
  "fashion": { meaning: "유행, 패션, 방식", pos: "n.", phonetic: "/ˈfæʃn/", example: "Study in an orderly fashion." },
  "fast": { meaning: "빠른; 빨리, 단식하다", pos: "a./ad.", phonetic: "/fæst/", example: "He runs very fast." },
  "fat": { meaning: "뚱뚱한, 살찐; 지방", pos: "a./n.", phonetic: "/fæt/", example: "Healthy fats are good for the body." },
  "fate": { meaning: "운명, 숙명", pos: "n.", phonetic: "/feɪt/", example: "Shape your own future fate." },
  "father": { meaning: "아버지, 창시자", pos: "n.", phonetic: "/ˈfɑːðər/", example: "My father is a kind teacher." },
  "fault": { meaning: "잘못, 결점, 단층", pos: "n.", phonetic: "/fɔːlt/", example: "Admit your own faults." },
  "favor": { meaning: "호의, 부탁; 편애하다", pos: "n./v.", phonetic: "/ˈfeɪvər/", example: "Do me a small favor." },
  "favorite": { meaning: "가장 좋아하는; 애호물", pos: "a./n.", phonetic: "/ˈfeɪvərɪt/", example: "English is my favorite subject." },
  "fear": { meaning: "두려움, 공포; 두려워하다", pos: "n./v.", phonetic: "/fɪr/", example: "Overcome fear of speaking English." },
  "feature": { meaning: "특징, 특색; 특징으로 삼다", pos: "n./v.", phonetic: "/ˈfiːtʃər/", example: "A key feature of the app." },
  "federal": { meaning: "연방의, 연합의", pos: "a.", phonetic: "/ˈfedərəl/", example: "Federal government policies." },
  "fee": { meaning: "요금, 수수료, 수업료", pos: "n.", phonetic: "/fiː/", example: "Pay the examination fee." },
  "feed": { meaning: "먹이를 주다, 먹이다", pos: "v.", phonetic: "/fiːd/", example: "Feed pets twice daily." },
  "feel": { meaning: "느끼다, 만지다; 느낌", pos: "v./n.", phonetic: "/fiːl/", example: "I feel great after morning exercise." },
  "female": { meaning: "여성의, 암컷의; 여성", pos: "a./n.", phonetic: "/ˈfiːmeɪl/", example: "Promote female leadership." },
  "fertile": { meaning: "비옥한, 기름진, 번식력 있는", pos: "a.", phonetic: "/ˈfɜːrtl/", example: "Fertile land produces abundant crops." },
  "festival": { meaning: "축제, 축전", pos: "n.", phonetic: "/ˈfestɪvl/", example: "Enjoy the high school cultural festival." },
  "festive": { meaning: "축제의, 축제 분위기의", pos: "a.", phonetic: "/ˈfestɪv/", example: "A cheerful and festive holiday mood." },
  "few": { meaning: "거의 없는, 소수의", pos: "a./pron.", phonetic: "/fjuː/", example: "A few students raised their hands." },
  "fiction": { meaning: "소설, 허구", pos: "n.", phonetic: "/ˈfɪkʃn/", example: "Distinguish between fiction and reality." },
  "fidelity": { meaning: "충실함, 충성, 정확도", pos: "n.", phonetic: "/fɪˈdeləti/", example: "High-fidelity audio pronunciation." },
  "fierce": { meaning: "사나운, 격렬한, 맹렬한", pos: "a.", phonetic: "/fɪrs/", example: "Fierce academic competition." },
  "figure": { meaning: "인물, 숫자, 모습; 이해하다", pos: "n./v.", phonetic: "/ˈfɪɡjər/", example: "Figure out the correct solution." },
  "file": { meaning: "파일, 서류철; 파일에 보관하다", pos: "n./v.", phonetic: "/faɪl/", example: "Save the document as a new file." },
  "finance": { meaning: "재정, 금융; 자금을 조달하다", pos: "n./v.", phonetic: "/ˈfaɪnæns/", example: "Manage personal finances wisely." },
  "find": { meaning: "찾다, 발견하다, 깨닫다", pos: "v.", phonetic: "/faɪnd/", example: "Find the correct definition in the dictionary." },
  "fine": { meaning: "좋은, 맑은, 괜찮은; 벌금", pos: "a./n.", phonetic: "/faɪn/", example: "The weather is very fine today." },
  "finger": { meaning: "손가락", pos: "n.", phonetic: "/ˈfɪŋɡər/", example: "Type words with nimble fingers." },
  "finish": { meaning: "끝내다, 마치다; 마무리", pos: "v./n.", phonetic: "/ˈfɪnɪʃ/", example: "Finish your homework on time." },
  "fire": { meaning: "불, 화재; 해고하다, 발사하다", pos: "n./v.", phonetic: "/ˈfaɪər/", example: "Firefighters put out the dangerous fire." },
  "firm": { meaning: "단단한, 확고한; 회사", pos: "a./n.", phonetic: "/fɜːrm/", example: "Maintain a firm resolution." },
  "fish": { meaning: "물고기, 생선; 낚시하다", pos: "n./v.", phonetic: "/fɪʃ/", example: "Colorful fish swim in the ocean." },
  "flexible": { meaning: "유연한, 융통성 있는", pos: "a.", phonetic: "/ˈfleksəbl/", example: "Keep a flexible study mindset." },
  "floor": { meaning: "바닥, 층", pos: "n.", phonetic: "/flɔːr/", example: "Our classroom is on the third floor." },
  "flourish": { meaning: "번영하다, 번창하다", pos: "v.", phonetic: "/ˈflɜːrɪʃ/", example: "Arts and sciences flourish in peaceful eras." },
  "flower": { meaning: "꽃; 꽃피다", pos: "n./v.", phonetic: "/ˈflaʊər/", example: "Bright yellow sunflowers." },
  "fluent": { meaning: "유창한, 능숙한", pos: "a.", phonetic: "/ˈfluːənt/", example: "Become fluent in spoken English." },
  "fly": { meaning: "날다, 비행하다; 파리", pos: "v./n.", phonetic: "/flaɪ/", example: "Birds fly high in the blue sky." },
  "focus": { meaning: "집중하다; 초점, 중심", pos: "v./n.", phonetic: "/ˈfoʊkəs/", example: "Focus your attention during class." },
  "food": { meaning: "음식, 식품, 식량", pos: "n.", phonetic: "/fuːd/", example: "Korean food is delicious and healthy." },
  "foot": { meaning: "발, 피트(길이 단위)", pos: "n.", phonetic: "/fʊt/", example: "Walk on foot to get exercise." },
  "forbid": { meaning: "금지하다, 못하게 하다", pos: "v.", phonetic: "/fərˈbɪd/", example: "Rules forbid cheating on exams." },
  "forecast": { meaning: "예보하다, 예측하다; 예보", pos: "v./n.", phonetic: "/ˈfɔːrkæst/", example: "The weather forecast predicts sunshine." },
  "foreign": { meaning: "외국의, 이질적인", pos: "a.", phonetic: "/ˈfɔːrən/", example: "Learn foreign languages and cultures." },
  "forest": { meaning: "숲, 삼림", pos: "n.", phonetic: "/ˈfɔːrɪst/", example: "Take a walk in the green forest." },
  "forget": { meaning: "잊다, 깜빡하다, 망각하다", pos: "v.", phonetic: "/fərˈɡet/", example: "Never forget where you started." },
  "forgive": { meaning: "용서하다", pos: "v.", phonetic: "/fərˈɡɪv/", example: "Forgive those who make honest mistakes." },
  "fork": { meaning: "포크, 갈림길", pos: "n.", phonetic: "/fɔːrk/", example: "Eat spaghetti with a fork." },
  "formal": { meaning: "공식적인, 격식 차린", pos: "a.", phonetic: "/ˈfɔːrml/", example: "Wear formal attire to the interview." },
  "format": { meaning: "형식, 판형, 포맷; 서식을 만들다", pos: "n./v.", phonetic: "/ˈfɔːrmæt/", example: "Submit your paper in standard format." },
  "formation": { meaning: "형성, 구성, 대형", pos: "n.", phonetic: "/fɔːrˈmeɪʃn/", example: "The formation of study habits." },
  "former": { meaning: "이전의, 전자의; 전자", pos: "a./n.", phonetic: "/ˈfɔːrmər/", example: "The former chapter discussed grammar." },
  "formidable": { meaning: "만만찮은, 어마어마한", pos: "a.", phonetic: "/ˈfɔːrmɪdəbl/", example: "A formidable vocabulary challenge." },
  "formula": { meaning: "공식, 처방", pos: "n.", phonetic: "/ˈfɔːrmjələ/", example: "Memorize math formulas." },
  "fortress": { meaning: "요새, 성채", pos: "n.", phonetic: "/ˈfɔːrtrəs/", example: "Historic stone fortress on the mountain." },
  "fortune": { meaning: "운, 행운, 재산", pos: "n.", phonetic: "/ˈfɔːrtʃən/", example: "Good fortune favors the prepared." },
  "forward": { meaning: "앞으로; 전방의; 전송하다", pos: "ad./a./v.", phonetic: "/ˈfɔːrwərd/", example: "Move forward toward your goals." },
  "fossil": { meaning: "화석; 화석의", pos: "n./a.", phonetic: "/ˈfɑːsl/", example: "Fossil fuels emit greenhouse gases." },
  "foster": { meaning: "기르다, 육성하다, 촉진하다", pos: "v.", phonetic: "/ˈfɔːstər/", example: "Foster creative thinking skills." },
  "foundation": { meaning: "기초, 토대, 재단", pos: "n.", phonetic: "/faʊnˈdeɪʃn/", example: "Build a solid grammar foundation." },
  "fraction": { meaning: "분수, 아주 작은 일부", pos: "n.", phonetic: "/ˈfrækʃn/", example: "Master fractions in mathematics." },
  "fragment": { meaning: "조각, 파편; 산산조각이 나다", pos: "n./v.", phonetic: "/ˈfræɡmənt/", example: "Piece together sentence fragments." },
  "fragrant": { meaning: "향기로운, 향긋한", pos: "a.", phonetic: "/ˈfreɪɡrənt/", example: "Fragrant spring cherry blossoms." },
  "framework": { meaning: "체계, 틀, 뼈대", pos: "n.", phonetic: "/ˈfreɪmwɜːrk/", example: "A systematic vocabulary study framework." },
  "frantic": { meaning: "광란의, 허둥지둥하는", pos: "a.", phonetic: "/ˈfræntɪk/", example: "Avoid frantic last-minute cramming." },
  "fraternal": { meaning: "형제의, 우애의", pos: "a.", phonetic: "/frəˈtɜːrnl/", example: "Fraternal bond of mutual respect." },
  "free": { meaning: "자유로운, 무료의, 한가한", pos: "a.", phonetic: "/friː/", example: "Admission to the museum is free today." },
  "freedom": { meaning: "자유, 해방", pos: "n.", phonetic: "/ˈfriːdəm/", example: "Freedom of speech and education." },
  "frequency": { meaning: "빈도, 빈번함, 주파수", pos: "n.", phonetic: "/ˈfriːkwənsi/", example: "Sort extracted words by frequency of appearance." },
  "frequent": { meaning: "빈번한, 잦은; 자주 가다", pos: "a./v.", phonetic: "/ˈfriːkwənt/", example: "Frequent review builds permanent memory." },
  "fresh": { meaning: "신선한, 새로운, 상쾌한", pos: "a.", phonetic: "/freʃ/", example: "Breathe fresh mountain air." },
  "friction": { meaning: "마찰, 마찰력, 알력", pos: "n.", phonetic: "/ˈfrɪkʃn/", example: "Friction generates heat." },
  "friend": { meaning: "친구, 벗", pos: "n.", phonetic: "/frend/", example: "A true friend is a great treasure." },
  "friendship": { meaning: "우정, 친선", pos: "n.", phonetic: "/ˈfrendʃɪp/", example: "Cherish honest and sincere friendship." },
  "frontier": { meaning: "국경, 미개척 분야", pos: "n.", phonetic: "/frʌnˈtɪr/", example: "Explore new scientific frontiers." },
  "fruit": { meaning: "과일, 결실, 열매", pos: "n.", phonetic: "/fruːt/", example: "Eat fresh fruit every morning." },
  "fruitful": { meaning: "결실 있는, 유익한, 생산적인", pos: "a.", phonetic: "/ˈfruːtfl/", example: "A fruitful and rewarding study session." },
  "frustrate": { meaning: "좌절시키다, 실망시키다", pos: "v.", phonetic: "/ˈfrʌstreɪt/", example: "Don't let small setbacks frustrate you." },
  "fuel": { meaning: "연료; 부채질하다, 연료를 넣다", pos: "n./v.", phonetic: "/fjuːəl/", example: "Healthy food fuels your mind." },
  "fulfill": { meaning: "이행하다, 완수하다, 달성하다", pos: "v.", phonetic: "/fʊlˈfɪl/", example: "Fulfill your potential." },
  "full": { meaning: "가득 찬, 배부른, 완전한", pos: "a.", phonetic: "/fʊl/", example: "The room was full of laughter." },
  "fun": { meaning: "재미, 즐거움; 재미있는", pos: "n./a.", phonetic: "/fʌn/", example: "Learning English is exciting and fun." },
  "function": { meaning: "기능, 직무, 함수; 기능하다", pos: "n./v.", phonetic: "/ˈfʌŋkʃn/", example: "Every grammar rule has a communicative function." },
  "fund": { meaning: "기금, 자금; 자금을 대다", pos: "n./v.", phonetic: "/fʌnd/", example: "Fund the research project." },
  "fundamental": { meaning: "근본적인, 핵심적인; 기본", pos: "a./n.", phonetic: "/ˌfʌndəˈmentl/", example: "Master fundamental vocabulary principles." },
  "furious": { meaning: "몹시 화난, 격렬한", pos: "a.", phonetic: "/ˈfjʊriəs/", example: "He was furious about the unfair score." },
  "furnish": { meaning: "가구를 비치하다, 공급하다", pos: "v.", phonetic: "/ˈfɜːrnɪʃ/", example: "Furnish classrooms with desks." },
  "furniture": { meaning: "가구", pos: "n.", phonetic: "/ˈfɜːrnɪtʃər/", example: "Comfortable study room furniture." },
  "furthermore": { meaning: "더욱이, 게다가", pos: "ad.", phonetic: "/ˈfɜːrðərmɔːr/", example: "Furthermore, exercise boosts memory." },
  "gain": { meaning: "얻다, 획득하다; 이익", pos: "v./n.", phonetic: "/ɡeɪn/", example: "Gain confidence through daily quizzes." },
  "galactic": { meaning: "은하계의", pos: "a.", phonetic: "/ɡəˈlæktɪk/", example: "Explore galactic astronomy." },
  "galaxy": { meaning: "은하계, 우주", pos: "n.", phonetic: "/ˈɡæləksi/", example: "Millions of stars in the galaxy." },
  "gallant": { meaning: "용감한, 씩씩한, 당당한", pos: "a.", phonetic: "/ˈɡælənt/", example: "A gallant rescue by brave firefighters." },
  "game": { meaning: "게임, 경기, 놀이", pos: "n.", phonetic: "/ɡeɪm/", example: "Play a friendly vocabulary quiz game." },
  "gap": { meaning: "격차, 틈, 공백", pos: "n.", phonetic: "/ɡæp/", example: "Bridge the academic gap." },
  "garbage": { meaning: "쓰레기, 찌꺼기", pos: "n.", phonetic: "/ˈɡɑːrbɪdʒ/", example: "Recycle paper and plastic garbage." },
  "garden": { meaning: "정원, 뜰; 원예를 하다", pos: "n./v.", phonetic: "/ˈɡɑːrdn/", example: "Plant red roses in the front garden." },
  "gateway": { meaning: "관문, 출입구", pos: "n.", phonetic: "/ˈɡeɪtweɪ/", example: "Vocabulary is the gateway to English mastery." },
  "gender": { meaning: "성별, 젠더", pos: "n.", phonetic: "/ˈdʒendər/", example: "Promote gender equality." },
  "general": { meaning: "일반적인, 전반적인; 장군", pos: "a./n.", phonetic: "/ˈdʒenrəl/", example: "A general overview of high school English." },
  "generate": { meaning: "생성하다, 발생시키다", pos: "v.", phonetic: "/ˈdʒenəreɪt/", example: "Generate new ideas in brainstorming." },
  "generation": { meaning: "세대, 생성", pos: "n.", phonetic: "/ˌdʒenəˈreɪʃn/", example: "Pass down wisdom to the next generation." },
  "generic": { meaning: "일반적인, 포괄적인", pos: "a.", phonetic: "/dʒəˈnerɪk/", example: "Generic terms describing broad classes." },
  "generous": { meaning: "관대한, 아낌없는", pos: "a.", phonetic: "/ˈdʒenərəs/", example: "A kind and generous teacher." },
  "genius": { meaning: "천재, 천재성", pos: "n.", phonetic: "/ˈdʒiːniəs/", example: "Genius is one percent inspiration and 99% perspiration." },
  "gentle": { meaning: "온화한, 부드러운, 다정한", pos: "a.", phonetic: "/ˈdʒentl/", example: "Speak with a gentle voice." },
  "genuine": { meaning: "진짜의, 진실한", pos: "a.", phonetic: "/ˈdʒenjuɪn/", example: "Show genuine interest in learning." },
  "geography": { meaning: "지리학, 지리", pos: "n.", phonetic: "/dʒiˈɑːɡrəfi/", example: "Learn world geography and continents." },
  "geology": { meaning: "지질학", pos: "n.", phonetic: "/dʒiˈɑːlədʒi/", example: "Study rocks and minerals in geology." },
  "gift": { meaning: "선물, 타고난 재능", pos: "n.", phonetic: "/ɡɪft/", example: "Give a thoughtful birthday gift." },
  "girl": { meaning: "소녀, 여자아이", pos: "n.", phonetic: "/ɡɜːrl/", example: "The smart girl solved the puzzle." },
  "glacier": { meaning: "빙하", pos: "n.", phonetic: "/ˈɡleɪʃər/", example: "Ancient glaciers in polar regions." },
  "glance": { meaning: "힐끗 보다; 힐끗 봄", pos: "v./n.", phonetic: "/ɡlæns/", example: "Glance at the chapter summary." },
  "glass": { meaning: "유리, 유리잔, (복수) 안경", pos: "n.", phonetic: "/ɡlæs/", example: "Drink a glass of cold milk." },
  "glimpse": { meaning: "힐끗 보다; 언뜻 봄", pos: "v./n.", phonetic: "/ɡlɪmps/", example: "Catch a glimpse of the starry night." },
  "global": { meaning: "세계적인, 지구의, 전반적인", pos: "a.", phonetic: "/ˈɡloʊbl/", example: "A globalized digital society." },
  "glorious": { meaning: "영광스러운, 찬란한", pos: "a.", phonetic: "/ˈɡlɔːriəs/", example: "A glorious victory in the finals." },
  "glory": { meaning: "영광, 찬란함", pos: "n.", phonetic: "/ˈɡlɔːri/", example: "Celebrate the glory of victory." },
  "glove": { meaning: "장갑", pos: "n.", phonetic: "/ɡlʌv/", example: "Wear warm leather gloves in winter." },
  "golden": { meaning: "금빛의, 황금의, 귀중한", pos: "a.", phonetic: "/ˈɡoʊldn/", example: "Golden rules of language learning." },
  "good": { meaning: "좋은, 착한, 유익한", pos: "a.", phonetic: "/ɡʊd/", example: "Have a good habit of daily study." },
  "gorgeous": { meaning: "아주 멋진, 화려한", pos: "a.", phonetic: "/ˈɡɔːrdʒəs/", example: "A gorgeous sunset over the horizon." },
  "govern": { meaning: "통치하다, 지배하다, 규정하다", pos: "v.", phonetic: "/ˈɡʌvərn/", example: "Rules that govern sentence structures." },
  "government": { meaning: "정부, 행정부", pos: "n.", phonetic: "/ˈɡʌvərnmənt/", example: "Government investments in public education." },
  "grace": { meaning: "우아함, 은혜, 유예기간", pos: "n.", phonetic: "/ɡreɪs/", example: "Handle pressure with dignity and grace." },
  "gracious": { meaning: "우아한, 자애로운, 품위 있는", pos: "a.", phonetic: "/ˈɡreɪʃəs/", example: "Receive guests with gracious manners." },
  "grade": { meaning: "등급, 학년, 성적; 채점하다", pos: "n./v.", phonetic: "/ɡreɪd/", example: "Aim for a top grade in English." },
  "gradual": { meaning: "점진적인, 서서히 일어나는", pos: "a.", phonetic: "/ˈɡrædʒuəl/", example: "Steady daily study brings gradual mastery." },
  "graduate": { meaning: "졸업하다; 졸업생", pos: "v./n.", phonetic: "/ˈɡrædʒueɪt/", example: "Graduate from high school with honors." },
  "grain": { meaning: "곡물, 낟알, 알갱이", pos: "n.", phonetic: "/ɡreɪn/", example: "Whole grains provide healthy energy." },
  "grammar": { meaning: "문법, 어법", pos: "n.", phonetic: "/ˈɡræmər/", example: "Master foundational English grammar rules." },
  "grandfather": { meaning: "할아버지, 조부", pos: "n.", phonetic: "/ˈɡrænfɑːðər/", example: "My grandfather tells wonderful stories." },
  "grandmother": { meaning: "할머니, 조모", pos: "n.", phonetic: "/ˈɡrænmʌðər/", example: "Grandmother bakes delicious apple pies." },
  "grant": { meaning: "승인하다, 주다; 장학금, 보조금", pos: "v./n.", phonetic: "/ɡrænt/", example: "Granted a full university scholarship." },
  "grasp": { meaning: "붙잡다, 완전히 이해하다; 파악", pos: "v./n.", phonetic: "/ɡræsp/", example: "Grasp the main theme of the story." },
  "grass": { meaning: "풀, 잔디", pos: "n.", phonetic: "/ɡræs/", example: "Sit on the soft green grass." },
  "grateful": { meaning: "감사하는, 고마워하는", pos: "a.", phonetic: "/ˈɡreɪtfl/", example: "Be grateful for everyday blessings." },
  "gratitude": { meaning: "감사, 고마움", pos: "n.", phonetic: "/ˈɡrætɪtuːd/", example: "Express heartfelt gratitude to your parents." },
  "gravity": { meaning: "중력, 인력, 엄숙함", pos: "n.", phonetic: "/ˈɡrævəti/", example: "Newton discovered universal gravity." },
  "green": { meaning: "녹색의, 푸른; 녹색", pos: "a./n.", phonetic: "/ɡriːn/", example: "Spring brings fresh green leaves." },
  "ground": { meaning: "땅, 운동장, 지면", pos: "n.", phonetic: "/ɡraʊnd/", example: "Sit on the grassy ground." },
  "guarantee": { meaning: "보장하다, 보증하다; 보증", pos: "v./n.", phonetic: "/ˌɡærənˈtiː/", example: "Daily practice guarantees high test scores." },
  "guard": { meaning: "지키다, 보호하다; 경비원", pos: "v./n.", phonetic: "/ɡɑːrd/", example: "Guard your personal passwords." },
  "guardian": { meaning: "후견인, 보호자, 수호자", pos: "n.", phonetic: "/ˈɡɑːrdiən/", example: "Parents are legal guardians." },
  "guidance": { meaning: "지도, 안내, 지침", pos: "n.", phonetic: "/ˈɡaɪdns/", example: "Follow teacher guidance diligently." },
  "guilty": { meaning: "유죄의, 죄책감이 드는", pos: "a.", phonetic: "/ˈɡɪlti/", example: "He was found guilty of fraud." },
  "habitat": { meaning: "서식지, 거주 환경", pos: "n.", phonetic: "/ˈhæbɪtæt/", example: "Polar bears live in Arctic habitats." },
  "hair": { meaning: "머리카락, 털", pos: "n.", phonetic: "/her/", example: "She has long shiny black hair." },
  "halt": { meaning: "멈추다, 중단시키다; 정지", pos: "v./n.", phonetic: "/hɔːlt/", example: "Production ground to a halt." },
  "hand": { meaning: "손; 건네주다", pos: "n./v.", phonetic: "/hænd/", example: "Raise your hand to ask questions." },
  "handle": { meaning: "다루다, 처리하다; 손잡이", pos: "v./n.", phonetic: "/ˈhændl/", example: "Handle challenging tasks calmly." },
  "happy": { meaning: "행복한, 기쁜, 만족스러운", pos: "a.", phonetic: "/ˈhæpi/", example: "A happy heart makes a cheerful face." },
  "harbor": { meaning: "항구, 피난처; 품다", pos: "n./v.", phonetic: "/ˈhɑːrbər/", example: "Ships docked in the safe harbor." },
  "hardly": { meaning: "거의 ~않다", pos: "ad.", phonetic: "/ˈhɑːrdli/", example: "I could hardly hear the speaker." },
  "hardship": { meaning: "고난, 고초, 역경", pos: "n.", phonetic: "/ˈhɑːrdʃɪp/", example: "Overcome financial hardship through perseverance." },
  "harm": { meaning: "해치다, 손상시키다; 해악", pos: "v./n.", phonetic: "/hɑːrm/", example: "Smoking causes immense physical harm." },
  "harmony": { meaning: "조화, 화합, 화음", pos: "n.", phonetic: "/ˈhɑːrməni/", example: "Live in harmony with peers and nature." },
  "harsh": { meaning: "가혹한, 냉혹한, 거친", pos: "a.", phonetic: "/hɑːrʃ/", example: "Withstand harsh winter weather." },
  "harvest": { meaning: "수확하다; 수확, 결실", pos: "v./n.", phonetic: "/ˈhɑːrvɪst/", example: "Harvest golden crops in autumn." },
  "hat": { meaning: "모자", pos: "n.", phonetic: "/hæt/", example: "Put on your warm winter hat." },
  "hazard": { meaning: "위험, 위험 요소; 감행하다", pos: "n./v.", phonetic: "/ˈhæzərd/", example: "Fire is an occupational hazard." },
  "head": { meaning: "머리, 우두머리; 향하다", pos: "n./v.", phonetic: "/hed/", example: "Nod your head in agreement." },
  "header": { meaning: "머리말, 헤더, 헤딩", pos: "n.", phonetic: "/ˈhedər/", example: "Score a goal with a sharp soccer header." },
  "headline": { meaning: "표제, 헤드라인, 중요 뉴스", pos: "n.", phonetic: "/ˈhedlaɪn/", example: "Read top international news headlines." },
  "headquarters": { meaning: "본부, 본사", pos: "n.", phonetic: "/ˈhedkwɔːrtərz/", example: "The company headquarters is in Seoul." },
  "heal": { meaning: "치유되다, 낫다, 치료하다", pos: "v.", phonetic: "/hiːl/", example: "Wounds heal with proper rest and care." },
  "healthy": { meaning: "건강한, 유익한", pos: "a.", phonetic: "/ˈhelθi/", example: "Eat a well-balanced healthy diet." },
  "hear": { meaning: "듣다, 소식이 들리다", pos: "v.", phonetic: "/hɪr/", example: "I hear beautiful birdsong outside." },
  "heart": { meaning: "심장, 마음, 중심", pos: "n.", phonetic: "/hɑːrt/", example: "Study English with all your heart." },
  "heartbeat": { meaning: "심장 박동", pos: "n.", phonetic: "/ˈhɑːrtbiːt/", example: "A steady and calm heartbeat." },
  "heaven": { meaning: "하늘, 천국, 낙원", pos: "n.", phonetic: "/ˈhevn/", example: "Stars shine bright in the heavens." },
  "heavy": { meaning: "무거운, 묵직한, 심한", pos: "a.", phonetic: "/ˈhevi/", example: "This suitcase is very heavy." },
  "hello": { meaning: "안녕, 여보세요", pos: "interj.", phonetic: "/həˈloʊ/", example: "Say hello to your teachers politely." },
  "helmet": { meaning: "헬멧, 안전모", pos: "n.", phonetic: "/ˈhelmɪt/", example: "Always wear a bicycle safety helmet." },
  "help": { meaning: "돕다; 도움, 원조", pos: "v./n.", phonetic: "/help/", example: "Help your classmates whenever possible." },
  "heritage": { meaning: "유산, 전통", pos: "n.", phonetic: "/ˈherɪtɪdʒ/", example: "Preserve world cultural heritage." },
  "heroic": { meaning: "영웅적인, 용맹한", pos: "a.", phonetic: "/həˈroʊɪk/", example: "Heroic deeds of brave rescuers." },
  "hesitate": { meaning: "망설이다, 주저하다", pos: "v.", phonetic: "/ˈhezɪteɪt/", example: "Don't hesitate to ask questions." },
  "hierarchy": { meaning: "계급, 계층 구조, 위계", pos: "n.", phonetic: "/ˈhaɪərɑːrki/", example: "A strict corporate hierarchy." },
  "high": { meaning: "높은; 높이", pos: "a./ad.", phonetic: "/haɪ/", example: "Aim high and work hard." },
  "highlight": { meaning: "강조하다; 주요 부분", pos: "v./n.", phonetic: "/ˈhaɪlaɪt/", example: "Highlight key vocabulary words in yellow." },
  "highway": { meaning: "고속도로, 간선도로", pos: "n.", phonetic: "/ˈhaɪweɪ/", example: "Drive safely along the expressway highway." },
  "hill": { meaning: "언덕, 언덕길", pos: "n.", phonetic: "/hɪl/", example: "Walk up the gentle grassy hill." },
  "hinder": { meaning: "방해하다, 저해하다", pos: "v.", phonetic: "/ˈhɪndər/", example: "Loud noise hinders deep concentration." },
  "hint": { meaning: "힌트, 단서, 암시; 넌지시 말하다", pos: "n./v.", phonetic: "/hɪnt/", example: "Use spelling hints when memorizing." },
  "historian": { meaning: "역사가, 사학자", pos: "n.", phonetic: "/hɪˈstɔːriən/", example: "Historians analyze ancient manuscripts." },
  "holiday": { meaning: "휴일, 공휴일, 방학", pos: "n.", phonetic: "/ˈhɑːlədeɪ/", example: "Enjoy a relaxing summer holiday." },
  "holistic": { meaning: "전체론적인, 종합적인", pos: "a.", phonetic: "/hoʊˈlɪstɪk/", example: "A holistic approach to education." },
  "home": { meaning: "집, 고향; 집으로", pos: "n./ad.", phonetic: "/hoʊm/", example: "There is no place like home." },
  "hope": { meaning: "희망하다, 바라다; 희망", pos: "v./n.", phonetic: "/hoʊp/", example: "I hope you pass the exam." },
  "horizon": { meaning: "지평선, 수평선, 시야", pos: "n.", phonetic: "/həˈraɪzn/", example: "The sun rises over the eastern horizon." },
  "horizontal": { meaning: "수평의, 가로의", pos: "a.", phonetic: "/ˌhɔːrɪˈzɑːntl/", example: "Draw a horizontal line across the page." },
  "horse": { meaning: "말(동물)", pos: "n.", phonetic: "/hɔːrs/", example: "Riding a horse across the field." },
  "hospital": { meaning: "병원", pos: "n.", phonetic: "/ˈhɑːspɪtl/", example: "Doctors and nurses work in hospitals." },
  "hospitality": { meaning: "환대, 친절", pos: "n.", phonetic: "/ˌhɑːspɪˈtæləti/", example: "Treat travelers with warm hospitality." },
  "hostile": { meaning: "적대적인, 비우호적인", pos: "a.", phonetic: "/ˈhɑːstl/", example: "Living in a hostile environment." },
  "hot": { meaning: "뜨거운, 더운, 매운", pos: "a.", phonetic: "/hɑːt/", example: "Drink a cup of hot chocolate." },
  "hotel": { meaning: "호텔", pos: "n.", phonetic: "/hoʊˈtel/", example: "Stay at a cozy hotel during travel." },
  "hour": { meaning: "시간, 1시간", pos: "n.", phonetic: "/ˈaʊər/", example: "Study English for one hour daily." },
  "house": { meaning: "집, 주택; 수용하다", pos: "n./v.", phonetic: "/haʊs/", example: "Build a safe and cozy house." },
  "household": { meaning: "가정, 가구; 가정의", pos: "n./a.", phonetic: "/ˈhaʊshoʊld/", example: "Reduce monthly household expenses." },
  "huge": { meaning: "거대한, 막대한", pos: "a.", phonetic: "/hjuːdʒ/", example: "Made huge academic progress." },
  "humanity": { meaning: "인류, 인간성, 인도주의", pos: "n.", phonetic: "/hjuːˈmænəti/", example: "Serve humanity through science and art." },
  "humble": { meaning: "겸손한, 소박한; 겸손하게 만들다", pos: "a./v.", phonetic: "/ˈhʌmbl/", example: "Stay humble despite high success." },
  "hunger": { meaning: "배고픔, 갈망; 갈망하다", pos: "n./v.", phonetic: "/ˈhʌŋɡər/", example: "Satisfy your hunger for knowledge." },
  "hungry": { meaning: "배고픈, 갈망하는", pos: "a.", phonetic: "/ˈhʌŋɡri/", example: "Eat a healthy snack when you are hungry." },
  "hurricane": { meaning: "허리케인, 폭풍", pos: "n.", phonetic: "/ˈhɜːrəkən/", example: "Prepare safety kits for hurricanes." },
  "hurry": { meaning: "서두르다; 서두름", pos: "v./n.", phonetic: "/ˈhɜːri/", example: "Hurry up or we will miss the bus." },
  "hypothesis": { meaning: "가설, 가정", pos: "n.", phonetic: "/haɪˈpɑːθəsɪs/", example: "Formulate a testable scientific hypothesis." },
  "ice": { meaning: "얼음, 빙판", pos: "n.", phonetic: "/aɪs/", example: "Put ice cubes in your iced tea." },
  "idea": { meaning: "생각, 아이디어, 발상", pos: "n.", phonetic: "/aɪˈdiːə/", example: "That is a brilliant creative idea!" },
  "identical": { meaning: "동일한, 똑같은", pos: "a.", phonetic: "/aɪˈdentɪkl/", example: "Identical twins often share similar habits." },
  "identify": { meaning: "확인하다, 식별하다, 동일시하다", pos: "v.", phonetic: "/aɪˈdentɪfaɪ/", example: "Identify the main idea of the paragraph." },
  "identity": { meaning: "정체성, 신원", pos: "n.", phonetic: "/aɪˈdentəti/", example: "Cultivate strong cultural self-identity." },
  "ideology": { meaning: "이념, 이데올로기", pos: "n.", phonetic: "/ˌaɪdiˈɑːlədʒi/", example: "Political and social ideologies." },
  "idiom": { meaning: "관용구, 숙어, 독특한 표현 양식", pos: "n.", phonetic: "/ˈɪdiəm/", example: "Learn high-frequency CSAT English idioms." },
  "ignorant": { meaning: "무지한, 모르는", pos: "a.", phonetic: "/ˈɪɡnərənt/", example: "Don't stay ignorant of basic facts." },
  "ignore": { meaning: "무시하다, 간과하다", pos: "v.", phonetic: "/ɪɡˈnɔːr/", example: "Never ignore constructive feedback." },
  "illegal": { meaning: "불법의, 위법의", pos: "a.", phonetic: "/ɪˈliːɡl/", example: "Speeding is dangerous and illegal." },
  "illuminate": { meaning: "밝히다, 계몽하다, 설명하다", pos: "v.", phonetic: "/ɪˈluːmɪneɪt/", example: "Books illuminate the human mind." },
  "illustrate": { meaning: "삽화를 넣다, 설명하다", pos: "v.", phonetic: "/ˈɪləstreɪt/", example: "Illustrate complex ideas with clear diagrams." },
  "image": { meaning: "이미지, 사진, 형상, 심상", pos: "n.", phonetic: "/ˈɪmɪdʒ/", example: "An image aids memory retention." },
  "imagination": { meaning: "상상력, 창의력", pos: "n.", phonetic: "/ɪˌmædʒɪˈneɪʃn/", example: "Ignite your limitless creative imagination." },
  "imitate": { meaning: "모방하다, 흉내내다", pos: "v.", phonetic: "/ˈɪmɪteɪt/", example: "Imitate native pronunciation to improve." },
  "immediate": { meaning: "즉각적인, 당면한", pos: "a.", phonetic: "/ɪˈmiːdiət/", example: "Take immediate action on the problem." },
  "immense": { meaning: "엄청난, 거대한", pos: "a.", phonetic: "/ɪˈmens/", example: "The oceans hold immense mineral wealth." },
  "immerse": { meaning: "몰입시키다, 푹 담그다", pos: "v.", phonetic: "/ɪˈmɜːrs/", example: "Immerse yourself in English listening." },
  "immigrant": { meaning: "이민자; 이민의", pos: "n./a.", phonetic: "/ˈɪmɪɡrənt/", example: "Immigrants contribute to cultural richness." },
  "immune": { meaning: "면역의, 면제된", pos: "a.", phonetic: "/ɪˈmjuːn/", example: "Boost your immune system with vitamins." },
  "impact": { meaning: "영향, 충격; 영향을 주다", pos: "n./v.", phonetic: "/ˈɪmpækt/", example: "A positive impact on student growth." },
  "impatient": { meaning: "참을성 없는, 조급한", pos: "a.", phonetic: "/ɪmˈpeɪʃnt/", example: "Don't be impatient for fast results." },
  "imperative": { meaning: "필수적인, 명령의; 긴급과제", pos: "a./n.", phonetic: "/ɪmˈperətɪv/", example: "Daily practice is an absolute imperative." },
  "implement": { meaning: "실행하다, 이행하다; 도구", pos: "v./n.", phonetic: "/ˈɪmplɪment/", example: "Implement efficient spaced flashcards." },
  "implication": { meaning: "함축, 암시, 영향", pos: "n.", phonetic: "/ˌɪmplɪˈkeɪʃn/", example: "Consider the long-term implications." },
  "implicit": { meaning: "암묵적인, 내포된", pos: "a.", phonetic: "/ɪmˈplɪsɪt/", example: "An implicit understanding between friends." },
  "imply": { meaning: "암시하다, 넌지시 비추다", pos: "v.", phonetic: "/ɪmˈplaɪ/", example: "Her silence implies disagreement." },
  "impose": { meaning: "부과하다, 강요하다", pos: "v.", phonetic: "/ɪmˈpoʊz/", example: "Impose strict classroom rules." },
  "impress": { meaning: "깊은 인상을 주다, 감동시키다", pos: "v.", phonetic: "/ɪmˈpres/", example: "Her essay impressed the evaluators." },
  "impression": { meaning: "인상, 느낌, 감명", pos: "n.", phonetic: "/ɪmˈpreʃn/", example: "Make a positive first impression." },
  "improve": { meaning: "향상시키다, 개선하다", pos: "v.", phonetic: "/ɪmˈpruːv/", example: "Improve vocabulary scores day by day." },
  "impulse": { meaning: "충동, 자극, 충격", pos: "n.", phonetic: "/ˈɪmpʌls/", example: "Control impulsive gaming habits." },
  "incentive": { meaning: "유인, 장려책, 동기", pos: "n.", phonetic: "/ɪnˈsentɪv/", example: "Financial incentives boost productivity." },
  "incident": { meaning: "사건, 사고, 일", pos: "n.", phonetic: "/ˈɪnsɪdənt/", example: "A minor traffic incident occurred." },
  "incline": { meaning: "기울이다, 마음이 내키다; 경사", pos: "v./n.", phonetic: "/ɪnˈklaɪn/", example: "I incline to agree with your viewpoint." },
  "include": { meaning: "포함하다", pos: "v.", phonetic: "/ɪnˈkluːd/", example: "The vocabulary deck includes 1000 words." },
  "inclusive": { meaning: "포용적인, 포괄적인", pos: "a.", phonetic: "/ɪnˈkluːsɪv/", example: "An inclusive and welcoming classroom." },
  "income": { meaning: "소득, 수입", pos: "n.", phonetic: "/ˈɪnkʌm/", example: "Manage monthly household income." },
  "incorporate": { meaning: "통합하다, 포함하다, 법인으로 만들다", pos: "v.", phonetic: "/ɪnˈkɔːrpəreɪt/", example: "Incorporate multimedia into lessons." },
  "increase": { meaning: "증가하다, 늘리다; 증가", pos: "v./n.", phonetic: "/ɪnˈkriːs/", example: "Increase reading speed with practice." },
  "incredible": { meaning: "믿을 수 없는, 대단한", pos: "a.", phonetic: "/ɪnˈkredəbl/", example: "An incredible academic achievement." },
  "independent": { meaning: "독립적인, 자주적인", pos: "a.", phonetic: "/ˌɪndɪˈpendənt/", example: "Become an independent self-directed learner." },
  "index": { meaning: "색인, 지수, 인덱스; 색인을 만들다", pos: "n./v.", phonetic: "/ˈɪndeks/", example: "Consult the index at the back of the book." },
  "indicate": { meaning: "나타내다, 가리키다, 시사하다", pos: "v.", phonetic: "/ˈɪndɪkeɪt/", example: "Data indicates rapid improvement." },
  "indicator": { meaning: "지표, 표시기", pos: "n.", phonetic: "/ˈɪndɪkeɪtər/", example: "Vocabulary size is a strong reading indicator." },
  "individual": { meaning: "개인의, 독특한; 개인", pos: "a./n.", phonetic: "/ˌɪndɪˈvɪdʒuəl/", example: "Respect individual learning styles." },
  "induce": { meaning: "유도하다, 설득하다, 야기하다", pos: "v.", phonetic: "/ɪnˈduːs/", example: "Induce deep relaxation." },
  "indulge": { meaning: "마음껏 누리다, 빠지다", pos: "v.", phonetic: "/ɪnˈdʌldʒ/", example: "Indulge in an inspiring English book." },
  "industrial": { meaning: "산업의, 공업의", pos: "a.", phonetic: "/ɪnˈdʌstriəl/", example: "The Industrial Revolution changed society." },
  "inevitable": { meaning: "불가피한, 피할 수 없는", pos: "a.", phonetic: "/ɪnˈevɪtəbl/", example: "Change is an inevitable part of life." },
  "infant": { meaning: "유아, 젖먹이", pos: "n.", phonetic: "/ˈɪnfənt/", example: "Infants learn languages naturally." },
  "infect": { meaning: "감염시키다, 전염시키다", pos: "v.", phonetic: "/ɪnˈfekt/", example: "Wash hands to prevent virus infection." },
  "infection": { meaning: "감염, 전염병", pos: "n.", phonetic: "/ɪnˈfekʃn/", example: "Prevent infection by washing hands." },
  "infer": { meaning: "추론하다, 미루어 짐작하다", pos: "v.", phonetic: "/ɪnˈfɜːr/", example: "Infer the author's hidden intent." },
  "infinite": { meaning: "무한한, 끝없는", pos: "a.", phonetic: "/ˈɪnfɪnət/", example: "The infinite expanse of space." },
  "infinity": { meaning: "무한, 무한대", pos: "n.", phonetic: "/ɪnˈfɪnəti/", example: "The vast infinity of the universe." },
  "inflation": { meaning: "물가 상승, 인플레이션", pos: "n.", phonetic: "/ɪnˈfleɪʃn/", example: "High inflation raises the cost of living." },
  "influence": { meaning: "영향을 주다; 영향력", pos: "v./n.", phonetic: "/ˈɪnfluəns/", example: "Teachers exert a noble lifelong influence." },
  "inform": { meaning: "알리다, 통지하다", pos: "v.", phonetic: "/ɪnˈfɔːrm/", example: "Inform the teacher of your absence." },
  "infrastructure": { meaning: "기반 시설, 인프라", pos: "n.", phonetic: "/ˈɪnfrəstrʌktʃər/", example: "Modern digital school infrastructure." },
  "ingredient": { meaning: "재료, 성분, 구성요소", pos: "n.", phonetic: "/ɪnˈɡriːdiənt/", example: "Effort is a key ingredient of triumph." },
  "inhabit": { meaning: "거주하다, 서식하다", pos: "v.", phonetic: "/ɪnˈhæbɪt/", example: "Tigers inhabit dense jungles." },
  "inherent": { meaning: "내재된, 타고난, 고유의", pos: "a.", phonetic: "/ɪnˈhɪrənt/", example: "Curiosity is inherent in all humans." },
  "inherit": { meaning: "상속하다, 물려받다", pos: "v.", phonetic: "/ɪnˈherɪt/", example: "Inherit wisdom from past generations." },
  "initial": { meaning: "초기의, 처음의; 머리글자", pos: "a./n.", phonetic: "/ɪˈnɪʃl/", example: "Overcome initial learning hurdles." },
  "initiate": { meaning: "시작하다, 착수하다, 창시하다", pos: "v.", phonetic: "/ɪˈnɪʃieɪt/", example: "Initiate a school recycling project." },
  "initiative": { meaning: "주도권, 솔선, 계획", pos: "n.", phonetic: "/ɪˈnɪʃətɪv/", example: "Take the personal initiative to study daily." },
  "injure": { meaning: "다치게 하다, 손상시키다", pos: "v.", phonetic: "/ˈɪndʒər/", example: "Wear a helmet to avoid injury." },
  "innocent": { meaning: "무죄의, 결백한, 순진한", pos: "a.", phonetic: "/ˈɪnəsnt/", example: "Presume innocent until proven guilty." },
  "innovate": { meaning: "혁신하다, 쇄신하다", pos: "v.", phonetic: "/ˈɪnəveɪt/", example: "Innovate educational tools for learners." },
  "innovation": { meaning: "혁신, 쇄신", pos: "n.", phonetic: "/ˌɪnəˈveɪʃn/", example: "Technological innovation shapes our future." },
  "input": { meaning: "입력, 투입; 입력하다", pos: "n./v.", phonetic: "/ˈɪnpʊt/", example: "Enter your input in the search bar." },
  "inquire": { meaning: "묻다, 문의하다, 조사하다", pos: "v.", phonetic: "/ɪnˈkwaɪər/", example: "Inquire about university admission requirements." },
  "insight": { meaning: "통찰력, 안목", pos: "n.", phonetic: "/ˈɪnsaɪt/", example: "Gain deep insights into English grammar." },
  "insist": { meaning: "주장하다, 고집하다", pos: "v.", phonetic: "/ɪnˈsɪst/", example: "He insisted on solving it himself." },
  "inspect": { meaning: "점검하다, 검사하다", pos: "v.", phonetic: "/ɪnˈspekt/", example: "Inspect every sentence for spelling." },
  "inspire": { meaning: "영감을 주다, 고무하다", pos: "v.", phonetic: "/ɪnˈspaɪər/", example: "Inspire classmates with kind encouragement." },
  "install": { meaning: "설치하다, 장치하다", pos: "v.", phonetic: "/ɪnˈstɔːl/", example: "Install educational vocabulary software." },
  "instance": { meaning: "사례, 경우; 예로 들다", pos: "n./v.", phonetic: "/ˈɪnstəns/", example: "For instance, consider solar energy." },
  "instant": { meaning: "즉각적인; 순간", pos: "a./n.", phonetic: "/ˈɪnstənt/", example: "Get instant dictionary lookup results." },
  "instead": { meaning: "대신에", pos: "ad.", phonetic: "/ɪnˈsted/", example: "Read a book instead of watching television." },
  "instinct": { meaning: "본능, 직관", pos: "n.", phonetic: "/ˈɪnstɪŋkt/", example: "Follow your intuitive instincts." },
  "institute": { meaning: "연구소, 협회; 도입하다", pos: "n./v.", phonetic: "/ˈɪnstɪtuːt/", example: "The national science research institute." },
  "instruct": { meaning: "지시하다, 가르치다", pos: "v.", phonetic: "/ɪnˈstrʌkt/", example: "Instruct students on test strategies." },
  "instrument": { meaning: "악기, 기구, 수단", pos: "n.", phonetic: "/ˈɪnstrəmənt/", example: "Play a musical instrument." },
  "insult": { meaning: "모욕하다; 모욕", pos: "v./n.", phonetic: "/ɪnˈsʌlt/", example: "Never insult your classmates." },
  "insurance": { meaning: "보험, 보증", pos: "n.", phonetic: "/ɪnˈʃʊrəns/", example: "Health insurance covers medical fees." },
  "integral": { meaning: "필수적인, 완전한, 적분의", pos: "a./n.", phonetic: "/ˈɪntɪɡrəl/", example: "Vocabulary is an integral part of English." },
  "integrate": { meaning: "통합하다, 융합하다", pos: "v.", phonetic: "/ˈɪntɪɡreɪt/", example: "Integrate technology into language study." },
  "integrity": { meaning: "진실성, 청렴, 온전함", pos: "n.", phonetic: "/ɪnˈteɡrəti/", example: "Maintain academic honesty and integrity." },
  "intellect": { meaning: "지성, 지능, 지식인", pos: "n.", phonetic: "/ˈɪntəlekt/", example: "Cultivate your intellect through reading." },
  "intelligent": { meaning: "지적인, 영리한", pos: "a.", phonetic: "/ɪnˈtelɪdʒənt/", example: "Artificial intelligent systems." },
  "intend": { meaning: "의도하다, 작정하다", pos: "v.", phonetic: "/ɪnˈtend/", example: "I intend to achieve first rank." },
  "intense": { meaning: "강렬한, 극심한, 열렬한", pos: "a.", phonetic: "/ɪnˈtens/", example: "Engage in intense test preparation." },
  "intensify": { meaning: "강화하다, 격렬해지다", pos: "v.", phonetic: "/ɪnˈtensɪfaɪ/", example: "Intensify vocabulary test preparation." },
  "interact": { meaning: "상호작용하다, 소통하다", pos: "v.", phonetic: "/ˌɪntərˈækt/", example: "Interact actively with native speakers." },
  "interactive": { meaning: "상호작용하는, 대화형의", pos: "a.", phonetic: "/ˌɪntərˈæktɪv/", example: "Enjoy interactive quizzes and games." },
  "interest": { meaning: "관심, 흥미, 이자; 관심을 끌다", pos: "n./v.", phonetic: "/ˈɪntrəst/", example: "Develop an interest in science." },
  "interfere": { meaning: "간섭하다, 방해하다", pos: "v.", phonetic: "/ˌɪntərˈfɪr/", example: "Don't interfere in private affairs." },
  "internal": { meaning: "내부의, 국내의", pos: "a.", phonetic: "/ɪnˈtɜːrnl/", example: "Internal organs of the body." },
  "interpret": { meaning: "해석하다, 통역하다", pos: "v.", phonetic: "/ɪnˈtɜːrprɪt/", example: "Interpret difficult poetry." },
  "interval": { meaning: "간격, 휴식 시간", pos: "n.", phonetic: "/ˈɪntərvl/", example: "Take five-minute study intervals." },
  "intervene": { meaning: "개입하다, 중재하다", pos: "v.", phonetic: "/ˌɪntərˈviːn/", example: "Teachers intervene to resolve conflicts." },
  "interview": { meaning: "면접, 인터뷰; 면접을 보다", pos: "n./v.", phonetic: "/ˈɪntərvjuː/", example: "Prepare for the college admission interview." },
  "intimate": { meaning: "친밀한, 은밀한", pos: "a.", phonetic: "/ˈɪntɪmət/", example: "An intimate and supportive study group." },
  "introduce": { meaning: "소개하다, 도입하다", pos: "v.", phonetic: "/ˌɪntrəˈduːs/", example: "Let me introduce the new system." },
  "intuition": { meaning: "직관, 직감", pos: "n.", phonetic: "/ˌɪntuˈɪʃn/", example: "Develop strong linguistic intuition." },
  "invade": { meaning: "침략하다, 침범하다", pos: "v.", phonetic: "/ɪnˈveɪd/", example: "Do not let distractions invade study time." },
  "invaluable": { meaning: "매우 귀중한, 환산할 수 없는", pos: "a.", phonetic: "/ɪnˈvæljuəbl/", example: "A 3,000 word vocabulary is invaluable." },
  "invent": { meaning: "발명하다, 고안하다", pos: "v.", phonetic: "/ɪnˈvent/", example: "Edison invented the light bulb." },
  "inventory": { meaning: "재고품, 물품 목록", pos: "n.", phonetic: "/ˈɪnvəntɔːri/", example: "Check your personal vocabulary inventory." },
  "invest": { meaning: "투자하다, 쏟다", pos: "v.", phonetic: "/ɪnˈvest/", example: "Invest twenty minutes in English every day." },
  "investigate": { meaning: "수사하다, 조사하다", pos: "v.", phonetic: "/ɪnˈvestɪɡeɪt/", example: "Scientists investigate the cause of the disease." },
  "invisible": { meaning: "보이지 않는, 눈에 보이지 않는", pos: "a.", phonetic: "/ɪnˈvɪzəbl/", example: "Invisible wireless internet radio waves." },
  "invoice": { meaning: "청구서, 송장; 청구하다", pos: "n./v.", phonetic: "/ˈɪnvɔɪs/", example: "Check the itemized fee invoice." },
  "invoke": { meaning: "적용하다, 불러일으키다", pos: "v.", phonetic: "/ɪnˈvoʊk/", example: "Invoke smart learning algorithms." },
  "involve": { meaning: "포함하다, 관여시키다", pos: "v.", phonetic: "/ɪnˈvɑːlv/", example: "Active learning involves practicing aloud." },
  "ironic": { meaning: "반어적인, 아이러니한", pos: "a.", phonetic: "/aɪˈrɑːnɪk/", example: "An ironic twist in the story." },
  "island": { meaning: "섬", pos: "n.", phonetic: "/ˈaɪlənd/", example: "Jeju is a famous volcanic island in Korea." },
  "isolate": { meaning: "격리하다, 고립시키다", pos: "v.", phonetic: "/ˈaɪsəleɪt/", example: "Isolate and master difficult words." },
  "issue": { meaning: "문제, 쟁점, 발행물; 발표하다", pos: "n./v.", phonetic: "/ˈɪʃuː/", example: "Discuss pressing environmental issues." },
  "item": { meaning: "항목, 품목, 물품", pos: "n.", phonetic: "/ˈaɪtəm/", example: "Check each item on the study list." },
  "iterate": { meaning: "반복하다, 되풀이하다", pos: "v.", phonetic: "/ˈɪtəreɪt/", example: "Iterate quizzes until you reach 100%." },
  "jacket": { meaning: "재킷, 상의", pos: "n.", phonetic: "/ˈdʒækɪt/", example: "Zip up your warm winter jacket." },
  "jealous": { meaning: "질투하는, 시기하는", pos: "a.", phonetic: "/ˈdʒeləs/", example: "Don't be jealous of others' success." },
  "journal": { meaning: "학술지, 일기, 저널", pos: "n.", phonetic: "/ˈdʒɜːrnl/", example: "Write in your English journal daily." },
  "journey": { meaning: "여행, 여정; 여행하다", pos: "n./v.", phonetic: "/ˈdʒɜːrni/", example: "Your exciting journey to 3,000 words!" },
  "joyous": { meaning: "아주 기쁜, 즐거운", pos: "a.", phonetic: "/ˈdʒɔɪəs/", example: "A joyous celebration of learning triumphs." },
  "judge": { meaning: "판단하다; 판사, 심판", pos: "v./n.", phonetic: "/dʒʌdʒ/", example: "Never judge a book by its cover." },
  "judgment": { meaning: "판단, 판결, 판단력", pos: "n.", phonetic: "/ˈdʒʌdʒmənt/", example: "Exercise sound moral and critical judgment." },
  "judicial": { meaning: "사법의, 재판의", pos: "a.", phonetic: "/dʒuˈdɪʃl/", example: "The fair and independent judicial system." },
  "juggle": { meaning: "저글링하다, 곡예하듯 처리하다", pos: "v.", phonetic: "/ˈdʒʌɡl/", example: "Juggle study, sports, and hobbies well." },
  "juice": { meaning: "주스, 과즙", pos: "n.", phonetic: "/dʒuːs/", example: "Freshly squeezed orange juice." },
  "jump": { meaning: "뛰다, 점프하다; 도약", pos: "v./n.", phonetic: "/dʒʌmp/", example: "Jump for joy after winning." },
  "justice": { meaning: "정의, 공정, 사법", pos: "n.", phonetic: "/ˈdʒʌstɪs/", example: "Uphold peace and social justice." },
  "justify": { meaning: "정당화하다, 해명하다", pos: "v.", phonetic: "/ˈdʒʌstɪfaɪ/", example: "Justify your answer with textual evidence." },
  "juvenile": { meaning: "청소년의; 청소년", pos: "a./n.", phonetic: "/ˈdʒuːvənl/", example: "Support juvenile literature reading." },
  "keen": { meaning: "열심인, 예리한, 치열한", pos: "a.", phonetic: "/kiːn/", example: "Have a keen interest in English idioms." },
  "key": { meaning: "열쇠, 비결, 핵심; 핵심적인", pos: "n./a.", phonetic: "/kiː/", example: "Practice is key to language acquisition." },
  "kick": { meaning: "차다, 발로 차다; 발차기", pos: "v./n.", phonetic: "/kɪk/", example: "Kick the soccer ball into the net." },
  "kid": { meaning: "아이, 어린이; 농담하다", pos: "n./v.", phonetic: "/kɪd/", example: "Kids love playing outdoors." },
  "kill": { meaning: "죽이다, 없애다", pos: "v.", phonetic: "/kɪl/", example: "Don't kill time with endless gaming." },
  "kind": { meaning: "친절한; 종류, 유형", pos: "a./n.", phonetic: "/kaɪnd/", example: "Be kind and helpful to others." },
  "king": { meaning: "왕, 국왕", pos: "n.", phonetic: "/kɪŋ/", example: "King Sejong created the Korean alphabet Hangul." },
  "kingdom": { meaning: "왕국, 분야", pos: "n.", phonetic: "/ˈkɪŋdəm/", example: "Explore the animal kingdom." },
  "kinship": { meaning: "친족 관계, 유대감", pos: "n.", phonetic: "/ˈkɪnʃɪp/", example: "Feel a warm kinship with fellow learners." },
  "kitchen": { meaning: "부엌, 주방", pos: "n.", phonetic: "/ˈkɪtʃɪn/", example: "Cook delicious meals in the kitchen." },
  "knee": { meaning: "무릎", pos: "n.", phonetic: "/niː/", example: "Bend your knees while exercising." },
  "knife": { meaning: "칼, 나이프", pos: "n.", phonetic: "/naɪf/", example: "Cut bread safely with a bread knife." },
  "know": { meaning: "알다, 알고 있다", pos: "v.", phonetic: "/noʊ/", example: "Do you know the meaning of this word?" },
  "labor": { meaning: "노동, 근로; 힘써 일하다", pos: "n./v.", phonetic: "/ˈleɪbər/", example: "Respect all forms of manual labor." },
  "laboratory": { meaning: "실험실, 연구실", pos: "n.", phonetic: "/ˈlæbrətɔːri/", example: "Perform science tests in the laboratory." },
  "lake": { meaning: "호수", pos: "n.", phonetic: "/leɪk/", example: "Row a wooden boat across the peaceful lake." },
  "lamp": { meaning: "램프, 스탠드 등", pos: "n.", phonetic: "/læmp/", example: "Turn on the desk lamp for reading." },
  "land": { meaning: "땅, 육지, 국토; 착륙하다", pos: "n./v.", phonetic: "/lænd/", example: "The airplane landed safely." },
  "landscape": { meaning: "풍경, 경관, 조경", pos: "n.", phonetic: "/ˈlændskeɪp/", example: "Admire the scenic mountain landscape." },
  "large": { meaning: "큰, 넓은, 대규모의", pos: "a.", phonetic: "/lɑːrdʒ/", example: "A large vocabulary unlocks fluent reading." },
  "last": { meaning: "마지막의, 지난; 지속되다", pos: "a./v.", phonetic: "/læst/", example: "This is our last lesson for today." },
  "late": { meaning: "늦은; 늦게", pos: "a./ad.", phonetic: "/leɪt/", example: "Don't be late for your morning class." },
  "laugh": { meaning: "웃다; 웃음", pos: "v./n.", phonetic: "/læf/", example: "Laugh aloud at funny jokes." },
  "launch": { meaning: "출시하다, 시작하다, 발사하다; 출시", pos: "v./n.", phonetic: "/lɔːntʃ/", example: "Launch a new educational vocabulary website." },
  "layer": { meaning: "층, 겹", pos: "n.", phonetic: "/ˈleɪər/", example: "The ozone layer protects the Earth." },
  "layout": { meaning: "배치, 레이아웃, 설계", pos: "n.", phonetic: "/ˈleɪaʊt/", example: "A sleek and clean app user interface layout." },
  "leadership": { meaning: "지도력, 리더십", pos: "n.", phonetic: "/ˈliːdərʃɪp/", example: "Display strong leadership in team projects." },
  "leaf": { meaning: "나뭇잎, 잎", pos: "n.", phonetic: "/liːf/", example: "Green leaves absorb sunlight." },
  "learn": { meaning: "배우다, 익히다, 알게 되다", pos: "v.", phonetic: "/lɜːrn/", example: "Learn from past mistakes." },
  "leave": { meaning: "떠나다, 남기다; 휴가", pos: "v./n.", phonetic: "/liːv/", example: "The bus leaves in five minutes." },
  "left": { meaning: "왼쪽의; 왼쪽으로; 남겨진", pos: "a./ad.", phonetic: "/left/", example: "Turn left at the intersection." },
  "leg": { meaning: "다리, 다리뼈", pos: "n.", phonetic: "/leɡ/", example: "Stretch your legs after long sitting." },
  "legacy": { meaning: "유산, 업적", pos: "n.", phonetic: "/ˈleɡəsi/", example: "Leave a lasting legacy of scholarship." },
  "legal": { meaning: "합법적인, 법률의", pos: "a.", phonetic: "/ˈliːɡl/", example: "Obtain professional legal advice." },
  "legend": { meaning: "전설, 전설적인 인물", pos: "n.", phonetic: "/ˈledʒənd/", example: "King Arthur and the Camelot legend." },
  "legitimate": { meaning: "정당한, 합법적인", pos: "a.", phonetic: "/lɪˈdʒɪtɪmət/", example: "A legitimate and valid question." },
  "leisure": { meaning: "여가, 레저, 한가함", pos: "n.", phonetic: "/ˈliːʒər/", example: "Read good books during weekend leisure." },
  "lesson": { meaning: "수업, 교훈", pos: "n.", phonetic: "/ˈlesn/", example: "Review today's English lesson." },
  "letter": { meaning: "편지, 글자, 문자", pos: "n.", phonetic: "/ˈletər/", example: "Write a heartfelt thank-you letter." },
  "liberal": { meaning: "자유로운, 너그러운, 인문학의", pos: "a.", phonetic: "/ˈlɪbərəl/", example: "Study liberal arts and sciences." },
  "liberate": { meaning: "해방하다, 자유롭게 하다", pos: "v.", phonetic: "/ˈlɪbəreɪt/", example: "Knowledge liberates minds from prejudice." },
  "liberty": { meaning: "자유, 해방", pos: "n.", phonetic: "/ˈlɪbərti/", example: "Statue of Liberty represents freedom." },
  "library": { meaning: "도서관", pos: "n.", phonetic: "/ˈlaɪbreri/", example: "Read quiet books in the public library." },
  "lie": { meaning: "눕다, 놓여 있다; 거짓말하다", pos: "v./n.", phonetic: "/laɪ/", example: "Never tell a lie to your friends." },
  "lifetime": { meaning: "평생, 일생; 평생의", pos: "n./a.", phonetic: "/ˈlaɪftaɪm/", example: "Mastery of English is a lifetime asset." },
  "light": { meaning: "빛, 조명, 가벼운; 밝히다", pos: "n./a./v.", phonetic: "/laɪt/", example: "Turn on the light in the dark room." },
  "lighthouse": { meaning: "등대", pos: "n.", phonetic: "/ˈlaɪthaʊs/", example: "The coastal lighthouse guides ships safely." },
  "like": { meaning: "좋아하다; ~처럼, ~와 같은", pos: "v./prep.", phonetic: "/laɪk/", example: "I like studying English with flashcards." },
  "limit": { meaning: "한계, 제한; 제한하다", pos: "n./v.", phonetic: "/ˈlɪmɪt/", example: "There is no limit to human knowledge." },
  "line": { meaning: "선, 줄, 행; 줄을 서다", pos: "n./v.", phonetic: "/laɪn/", example: "Stand in a neat line." },
  "linear": { meaning: "직선의, 순차적인", pos: "a.", phonetic: "/ˈlɪniər/", example: "Linear progression in math courses." },
  "linguistic": { meaning: "언어의, 언어학의", pos: "a.", phonetic: "/lɪŋˈɡwɪstɪk/", example: "Analyze linguistic features of English." },
  "link": { meaning: "연결, 관련; 연결하다", pos: "n./v.", phonetic: "/lɪŋk/", example: "Link theory to practice." },
  "lion": { meaning: "사자", pos: "n.", phonetic: "/ˈlaɪən/", example: "The lion is known as the king of the jungle." },
  "lip": { meaning: "입술", pos: "n.", phonetic: "/lɪp/", example: "Apply lip balm on dry lips." },
  "list": { meaning: "목록, 명단; 열거하다", pos: "n./v.", phonetic: "/lɪst/", example: "Make a list of words to review." },
  "listen": { meaning: "듣다, 귀를 기울이다", pos: "v.", phonetic: "/ˈlɪsn/", example: "Listen carefully to the audio pronunciation." },
  "literacy": { meaning: "문해력, 읽고 쓰는 능력", pos: "n.", phonetic: "/ˈlɪtərəsi/", example: "Promote digital and language literacy." },
  "literal": { meaning: "문자 그대로의, 직역의", pos: "a.", phonetic: "/ˈlɪtərəl/", example: "Understand both literal and figurative meanings." },
  "literature": { meaning: "문학, 문헌", pos: "n.", phonetic: "/ˈlɪtərətʃər/", example: "Korean and English classic literature." },
  "little": { meaning: "작은, 어린, 약간의", pos: "a./ad.", phonetic: "/ˈlɪtl/", example: "Little by little, you master English." },
  "live": { meaning: "살다, 거주하다; 살아있는", pos: "v./a.", phonetic: "/lɪv/", example: "Live happily with your family." },
  "lively": { meaning: "활기찬, 생생한", pos: "a.", phonetic: "/ˈlaɪvli/", example: "Engage in a lively classroom debate." },
  "logic": { meaning: "논리, 이치, 타당성", pos: "n.", phonetic: "/ˈlɑːdʒɪk/", example: "Follow strict deductive logic." },
  "logical": { meaning: "논리적인, 타당한", pos: "a.", phonetic: "/ˈlɑːdʒɪkl/", example: "Present logical and organized arguments." },
  "logistics": { meaning: "물류, 실행 계획", pos: "n.", phonetic: "/ləˈdʒɪstɪks/", example: "Coordinate school festival event logistics." },
  "long": { meaning: "긴, 오래; 갈망하다", pos: "a./ad./v.", phonetic: "/lɔːŋ/", example: "Take a long refreshing walk." },
  "longevity": { meaning: "장수, 오랜 지속", pos: "n.", phonetic: "/lɔːnˈdʒevəti/", example: "Healthy habits promote lifelong longevity." },
  "look": { meaning: "보다, 바라보다, ~처럼 보이다; 외모", pos: "v./n.", phonetic: "/lʊk/", example: "Look at the colorful picture." },
  "lose": { meaning: "잃다, 패배하다, 지다", pos: "v.", phonetic: "/luːz/", example: "Never lose courage during challenges." },
  "love": { meaning: "사랑하다; 사랑, 애정", pos: "v./n.", phonetic: "/lʌv/", example: "Love learning and love life." },
  "low": { meaning: "낮은, 적은; 낮게", pos: "a./ad.", phonetic: "/loʊ/", example: "Prices are very low this week." },
  "loyal": { meaning: "충실한, 충성스러운", pos: "a.", phonetic: "/ˈlɔɪəl/", example: "A loyal friend through thick and thin." },
  "loyalty": { meaning: "충성, 충실, 의리", pos: "n.", phonetic: "/ˈlɔɪəlti/", example: "Value student loyalty and dedication." },
  "lucid": { meaning: "명쾌한, 명료한", pos: "a.", phonetic: "/ˈluːsɪd/", example: "A lucid explanation of complex grammar." },
  "lucrative": { meaning: "수익성이 좋은, 유리한", pos: "a.", phonetic: "/ˈluːkrətɪv/", example: "Develop valuable and lucrative career skills." },
  "luminous": { meaning: "빛나는, 선명한", pos: "a.", phonetic: "/ˈluːmɪnəs/", example: "The luminous moon on clear nights." },
  "lunch": { meaning: "점심, 점심 식사", pos: "n.", phonetic: "/lʌntʃ/", example: "Eat a delicious and healthy lunch." },
  "luxury": { meaning: "사치, 호화로움; 고급의", pos: "n./a.", phonetic: "/ˈlʌkʃəri/", example: "Time to read quietly is a true luxury." },
  "lyrical": { meaning: "서정적인, 아름다운", pos: "a.", phonetic: "/ˈlɪrɪkl/", example: "A lyrical and touching English poem." },
  "magic": { meaning: "마법, 요술; 마법의", pos: "n./a.", phonetic: "/ˈmædʒɪk/", example: "The magician showed exciting magic tricks." },
  "magnificent": { meaning: "웅장한, 당당한, 훌륭한", pos: "a.", phonetic: "/mæɡˈnɪfɪsnt/", example: "A magnificent 3,000 vocabulary achievement." },
  "magnitude": { meaning: "규모, 중요도, 진도", pos: "n.", phonetic: "/ˈmæɡnɪtuːd/", example: "Measure earthquake seismic magnitude." },
  "mail": { meaning: "우편, 편지; 우편을 보내다", pos: "n./v.", phonetic: "/meɪl/", example: "Check your email inbox daily." },
  "maintain": { meaning: "유지하다, 관리하다, 주장하다", pos: "v.", phonetic: "/meɪnˈteɪn/", example: "Maintain regular daily study hours." },
  "majestic": { meaning: "위엄 있는, 웅대한", pos: "a.", phonetic: "/məˈdʒestɪk/", example: "Majestic snow-capped mountain peaks." },
  "major": { meaning: "주요한, 중대한; 전공", pos: "a./n.", phonetic: "/ˈmeɪdʒər/", example: "This is a major achievement." },
  "majority": { meaning: "다수, 과반수", pos: "n.", phonetic: "/məˈdʒɔːrəti/", example: "The vast majority of students passed." },
  "make": { meaning: "만들다, 창조하다, ~하게 하다", pos: "v.", phonetic: "/meɪk/", example: "Make good habits for study." },
  "man": { meaning: "남자, 사람, 인류", pos: "n.", phonetic: "/mæn/", example: "The kind man helped the lost puppy." },
  "manage": { meaning: "관리하다, 경영하다, 간신히 해내다", pos: "v.", phonetic: "/ˈmænɪdʒ/", example: "Manage your study schedule efficiently." },
  "manifest": { meaning: "명백히 나타내다; 명백한", pos: "v./a.", phonetic: "/ˈmænɪfest/", example: "Genius manifests in hard work." },
  "manipulate": { meaning: "조작하다, 교묘하게 다루다", pos: "v.", phonetic: "/məˈnɪpjuleɪt/", example: "Manipulate figures to fit hypotheses." },
  "mankind": { meaning: "인류, 인간", pos: "n.", phonetic: "/mænˈkaɪnd/", example: "Scientific progress benefits all mankind." },
  "manner": { meaning: "방식, 태도; (복수) 예의범절", pos: "n.", phonetic: "/ˈmænər/", example: "Polite table manners." },
  "manufacture": { meaning: "제조하다, 생산하다; 제조", pos: "v./n.", phonetic: "/ˌmænjuˈfæktʃər/", example: "Manufacture electronic components." },
  "many": { meaning: "많은, 다수의; 많은 사람들/것들", pos: "a./pron.", phonetic: "/ˈmeni/", example: "There are many new words to learn." },
  "map": { meaning: "지도, 약도; 계획하다", pos: "n./v.", phonetic: "/mæp/", example: "Look at the world map on the wall." },
  "margin": { meaning: "여백, 차이, 마진", pos: "n.", phonetic: "/ˈmɑːrdʒɪn/", example: "Take notes in the book margin." },
  "marine": { meaning: "바다의, 해양의, 해병대", pos: "a./n.", phonetic: "/məˈriːn/", example: "Protect marine ecosystems." },
  "market": { meaning: "시장, 마켓, 거래", pos: "n.", phonetic: "/ˈmɑːrkɪt/", example: "Buy fresh fruits at the traditional market." },
  "marry": { meaning: "결혼하다, 혼인시키다", pos: "v.", phonetic: "/ˈmæri/", example: "They got married in spring." },
  "marvel": { meaning: "경이로워하다; 경이, 경이로운 것", pos: "v./n.", phonetic: "/ˈmɑːrvl/", example: "Marvel at the wonders of outer space." },
  "massive": { meaning: "거대한, 대규모의, 육중한", pos: "a.", phonetic: "/ˈmæsɪv/", example: "A massive influx of tourists." },
  "masterpiece": { meaning: "걸작, 명작", pos: "n.", phonetic: "/ˈmæstərpiːs/", example: "Create a literary essay masterpiece." },
  "material": { meaning: "물질, 재료; 물질적인", pos: "n./a.", phonetic: "/məˈtɪriəl/", example: "Use sustainable materials." },
  "math": { meaning: "수학", pos: "n.", phonetic: "/mæθ/", example: "Practice math problem solving every day." },
  "mature": { meaning: "성숙한, 다 자란; 성숙하다", pos: "a./v.", phonetic: "/məˈtʃʊr/", example: "Develop a mature philosophical perspective." },
  "maximize": { meaning: "극대화하다, 최대한 활용하다", pos: "v.", phonetic: "/ˈmæksɪmaɪz/", example: "Maximize study efficiency with VocaQuest." },
  "meal": { meaning: "식사, 한 끼", pos: "n.", phonetic: "/miːl/", example: "Eat three healthy meals a day." },
  "meaning": { meaning: "의미, 뜻, 취지, 중요성", pos: "n.", phonetic: "/ˈmiːnɪŋ/", example: "Understand the deep meaning of the passage." },
  "meanwhile": { meaning: "그동안에, 한편", pos: "ad.", phonetic: "/ˈmiːnwaɪl/", example: "Meanwhile, the other team practiced." },
  "measure": { meaning: "측정하다; 조치, 수단", pos: "v./n.", phonetic: "/ˈmeʒər/", example: "Take prompt safety measures." },
  "meat": { meaning: "고기, 육류", pos: "n.", phonetic: "/miːt/", example: "Cook fresh meat for dinner." },
  "mechanism": { meaning: "기제, 장치, 메커니즘", pos: "n.", phonetic: "/ˈmekənɪzəm/", example: "The biological defense mechanism." },
  "media": { meaning: "대중 매체, 미디어", pos: "n.", phonetic: "/ˈmiːdiə/", example: "Mass media shapes public attitudes." },
  "mediate": { meaning: "중재하다, 조정하다", pos: "v.", phonetic: "/ˈmiːdieɪt/", example: "Mediate friendly agreements in group work." },
  "medical": { meaning: "의학의, 의료의", pos: "a.", phonetic: "/ˈmedɪkl/", example: "Pursue a career in medical research." },
  "meditate": { meaning: "명상하다, 묵상하다", pos: "v.", phonetic: "/ˈmedɪteɪt/", example: "Meditate ten minutes to calm your mind." },
  "medium": { meaning: "매체, 중간의; 매개물", pos: "n./a.", phonetic: "/ˈmiːdiəm/", example: "Language is a medium of thought." },
  "meet": { meaning: "만나다, 충족시키다", pos: "v.", phonetic: "/miːt/", example: "Nice to meet you, my friend!" },
  "melody": { meaning: "멜로디, 선율, 곡조", pos: "n.", phonetic: "/ˈmelədi/", example: "A gentle and sweet acoustic melody." },
  "melon": { meaning: "멜론, 참외", pos: "n.", phonetic: "/ˈmelən/", example: "Sweet and juicy summer melon." },
  "melt": { meaning: "녹다, 용해되다, 녹이다", pos: "v.", phonetic: "/melt/", example: "Glaciers melt due to global warming." },
  "member": { meaning: "회원, 구성원, 멤버", pos: "n.", phonetic: "/ˈmembər/", example: "Active members of the English club." },
  "memory": { meaning: "기억, 기억력, 추억", pos: "n.", phonetic: "/ˈmeməri/", example: "Strengthen long-term memory with quizzes." },
  "mental": { meaning: "정신의, 마음의", pos: "a.", phonetic: "/ˈmentl/", example: "Mental health is as important as physical health." },
  "mention": { meaning: "언급하다, 말하다; 언급", pos: "v./n.", phonetic: "/ˈmenʃn/", example: "Did she mention the test date?" },
  "mentor": { meaning: "멘토, 조언자; 지도하다", pos: "n./v.", phonetic: "/ˈmentɔːr/", example: "A devoted teacher and inspirational mentor." },
  "menu": { meaning: "메뉴, 식단표, 메뉴판", pos: "n.", phonetic: "/ˈmenjuː/", example: "Choose your lunch from the menu." },
  "merchandise": { meaning: "상품, 물품; 매매하다", pos: "n./v.", phonetic: "/ˈmɜːrtʃəndaɪs/", example: "Buy quality school merchandise." },
  "mercy": { meaning: "자비, 인정", pos: "n.", phonetic: "/ˈmɜːrsi/", example: "Show mercy to the unfortunate." },
  "merely": { meaning: "단지, 다만", pos: "ad.", phonetic: "/ˈmɪrli/", example: "He is merely stating the facts." },
  "merge": { meaning: "병합하다, 통합하다, 합치다", pos: "v.", phonetic: "/mɜːrdʒ/", example: "Merge vocabulary decks seamlessly." },
  "merit": { meaning: "장점, 가치, 공로", pos: "n.", phonetic: "/ˈmerɪt/", example: "Evaluate essays on their own merits." },
  "metabolism": { meaning: "신진대사, 대사 작용", pos: "n.", phonetic: "/məˈtæbəlɪzəm/", example: "Physical exercise boosts cellular metabolism." },
  "metaphor": { meaning: "은유, 비유", pos: "n.", phonetic: "/ˈmetəfɔːr/", example: "'Time is a river' is a famous metaphor." },
  "method": { meaning: "방법, 방식, 체계성", pos: "n.", phonetic: "/ˈmeθəd/", example: "A scientific research method." },
  "methodology": { meaning: "방법론", pos: "n.", phonetic: "/ˌmeθəˈdɑːlədʒi/", example: "Apply proven scientific study methodologies." },
  "middle": { meaning: "중간의, 중앙의; 한가운데", pos: "a./n.", phonetic: "/ˈmɪdl/", example: "He is a diligent middle school student." },
  "migrate": { meaning: "이주하다, 이동하다", pos: "v.", phonetic: "/ˈmaɪɡreɪt/", example: "Swallows migrate south before winter." },
  "mild": { meaning: "온화한, 순한, 부드러운", pos: "a.", phonetic: "/maɪld/", example: "Enjoy mild spring weather." },
  "milestone": { meaning: "이정표, 획기적인 사건", pos: "n.", phonetic: "/ˈmaɪlstoʊn/", example: "Reaching 3,000 words is an epic milestone!" },
  "military": { meaning: "군사의, 군대의; 군대", pos: "a./n.", phonetic: "/ˈmɪlɪteri/", example: "Military defense strategies." },
  "milk": { meaning: "우유; 젖을 짜다", pos: "n./v.", phonetic: "/mɪlk/", example: "Drink a glass of warm milk." },
  "minimal": { meaning: "최소의, 극소의", pos: "a.", phonetic: "/ˈmɪnɪml/", example: "Keep disruption to a minimal level." },
  "minimize": { meaning: "최소화하다, 축소하다", pos: "v.", phonetic: "/ˈmɪnɪmaɪz/", example: "Minimize grammatical mistakes." },
  "minor": { meaning: "사소한, 소수의; 미성년자, 부전공", pos: "a./n.", phonetic: "/ˈmaɪnər/", example: "Correct minor punctuation flaws." },
  "minute": { meaning: "분(시간), 순간; 아주 작은", pos: "n./a.", phonetic: "/ˈmɪnɪt/", example: "Wait for five minutes." },
  "miracle": { meaning: "기적, 경이", pos: "n.", phonetic: "/ˈmɪrəkl/", example: "Hard work creates miracles." },
  "mirror": { meaning: "거울; 반영하다", pos: "n./v.", phonetic: "/ˈmɪrər/", example: "Look at yourself in the mirror and smile." },
  "misery": { meaning: "고통, 비참함, 빈곤", pos: "n.", phonetic: "/ˈmɪzəri/", example: "Relieve human poverty and misery." },
  "mislead": { meaning: "오도하다, 잘못 인도하다", pos: "v.", phonetic: "/ˌmɪsˈliːd/", example: "Misleading advertisements." },
  "miss": { meaning: "놓치다, 그리워하다", pos: "v.", phonetic: "/mɪs/", example: "Hurry up or you will miss the school bus." },
  "mission": { meaning: "임무, 사명, 전도", pos: "n.", phonetic: "/ˈmɪʃn/", example: "Our mission is educational excellence." },
  "mistake": { meaning: "실수, 잘못; 오해하다", pos: "n./v.", phonetic: "/mɪˈsteɪk/", example: "Learn and grow from your mistakes." },
  "mode": { meaning: "방식, 모드, 형태, 유행", pos: "n.", phonetic: "/moʊd/", example: "Switch to dark mode in the settings." },
  "moderate": { meaning: "적당한, 온건한; 누그러뜨리다", pos: "a./v.", phonetic: "/ˈmɑːdərət/", example: "Maintain moderate physical exercise." },
  "modern": { meaning: "현대의, 근대의, 최신의", pos: "a.", phonetic: "/ˈmɑːdərn/", example: "Modern digital technology." },
  "modify": { meaning: "수정하다, 변경하다, 수식하다", pos: "v.", phonetic: "/ˈmɑːdɪfaɪ/", example: "Modify the sentence for clarity." },
  "moisture": { meaning: "수분, 습기", pos: "n.", phonetic: "/ˈmɔɪstʃər/", example: "Plants absorb soil moisture." },
  "money": { meaning: "돈, 화폐, 재물", pos: "n.", phonetic: "/ˈmʌni/", example: "Save money wisely for the future." },
  "monitor": { meaning: "감시하다, 관찰하다; 모니터", pos: "v./n.", phonetic: "/ˈmɑːnɪtər/", example: "Monitor heart rates during exercise." },
  "monkey": { meaning: "원숭이", pos: "n.", phonetic: "/ˈmʌŋki/", example: "Monkeys climb trees quickly." },
  "monopoly": { meaning: "독점, 독점권", pos: "n.", phonetic: "/məˈnɑːpəli/", example: "Prevent market monopoly." },
  "month": { meaning: "월, 달, 1개월", pos: "n.", phonetic: "/mʌnθ/", example: "There are twelve months in a year." },
  "monument": { meaning: "기념비, 기념물", pos: "n.", phonetic: "/ˈmɑːnjumənt/", example: "Visit historical national monuments." },
  "moon": { meaning: "달, 위성", pos: "n.", phonetic: "/muːn/", example: "The full moon shines brightly tonight." },
  "moral": { meaning: "도덕적인, 윤리의; 교훈", pos: "a./n.", phonetic: "/ˈmɔːrəl/", example: "Stories that teach moral lessons." },
  "moreover": { meaning: "게다가, 더욱이", pos: "ad.", phonetic: "/mɔːrˈoʊvər/", example: "Moreover, regular sleep enhances focus." },
  "morning": { meaning: "아침, 오전", pos: "n.", phonetic: "/ˈmɔːrnɪŋ/", example: "Good morning, everyone!" },
  "mother": { meaning: "어머니, 엄마", pos: "n.", phonetic: "/ˈmʌðər/", example: "Mother is making warm vegetable soup." },
  "motivate": { meaning: "동기를 부여하다", pos: "v.", phonetic: "/ˈmoʊtɪveɪt/", example: "Teachers motivate students to learn." },
  "motive": { meaning: "동기, 유인", pos: "n.", phonetic: "/ˈmoʊtɪv/", example: "Examine the underlying motive." },
  "mountain": { meaning: "산, 산악", pos: "n.", phonetic: "/ˈmaʊntn/", example: "Hike up the mountain on weekends." },
  "mouse": { meaning: "생쥐, 컴퓨터 마우스", pos: "n.", phonetic: "/maʊs/", example: "Click with your computer mouse." },
  "mouth": { meaning: "입, 입구", pos: "n.", phonetic: "/maʊθ/", example: "Open your mouth and pronounce clearly." },
  "move": { meaning: "움직이다, 이사하다; 움직임", pos: "v./n.", phonetic: "/muːv/", example: "Move your body to the rhythm." },
  "movie": { meaning: "영화", pos: "n.", phonetic: "/ˈmuːvi/", example: "Watch an educational English animation movie." },
  "multiple": { meaning: "다양한, 다수의; 배수", pos: "a./n.", phonetic: "/ˈmʌltɪpl/", example: "Multiple choice exam questions." },
  "multiply": { meaning: "곱하다, 크게 증가시키다", pos: "v.", phonetic: "/ˈmʌltɪplaɪ/", example: "Multiply three by four." },
  "multitude": { meaning: "다수, 군중", pos: "n.", phonetic: "/ˈmʌltɪtuːd/", example: "A multitude of learning resources." },
  "muscle": { meaning: "근육, 힘", pos: "n.", phonetic: "/ˈmʌsl/", example: "Regular workouts build strong muscles." },
  "museum": { meaning: "박물관, 미술관", pos: "n.", phonetic: "/mjuˈziːəm/", example: "Visit the national science museum." },
  "music": { meaning: "음악, 곡조", pos: "n.", phonetic: "/ˈmjuːzɪk/", example: "Listen to relaxing classical music." },
  "musician": { meaning: "음악가, 연주자", pos: "n.", phonetic: "/mjuˈzɪʃn/", example: "The talented musician plays piano." },
  "mutual": { meaning: "상호간의, 공동의", pos: "a.", phonetic: "/ˈmjuːtʃuəl/", example: "Cultivate mutual trust and respect." },
  "mystery": { meaning: "신비, 불가사의, 수수께끼", pos: "n.", phonetic: "/ˈmɪstəri/", example: "Solve the scientific mystery." },
  "myth": { meaning: "신화, 잘못된 통념", pos: "n.", phonetic: "/mɪθ/", example: "Dispel common nutritional myths." },
  "naive": { meaning: "순진한, 순진무구한", pos: "a.", phonetic: "/naɪˈiːv/", example: "Don't hold naive expectations." },
  "name": { meaning: "이름, 명성; 명명하다", pos: "n./v.", phonetic: "/neɪm/", example: "Enter your full name." },
  "narrative": { meaning: "이야기, 서술; 서술적인", pos: "n./a.", phonetic: "/ˈnærətɪv/", example: "Write a compelling narrative essay." },
  "narrow": { meaning: "좁은, 편협한; 좁히다", pos: "a./v.", phonetic: "/ˈnæroʊ/", example: "Narrow down your research topic." },
  "nation": { meaning: "국가, 국민, 민족", pos: "n.", phonetic: "/ˈneɪʃn/", example: "A prosperous democratic nation." },
  "native": { meaning: "토착의, 원산의; 원주민", pos: "a./n.", phonetic: "/ˈneɪtɪv/", example: "Listen to native English pronunciations." },
  "nature": { meaning: "자연, 본성, 성질", pos: "n.", phonetic: "/ˈneɪtʃər/", example: "Respect the delicate balance of nature." },
  "navigate": { meaning: "항해하다, 길을 찾다", pos: "v.", phonetic: "/ˈnævɪɡeɪt/", example: "Navigate through the app smoothly." },
  "near": { meaning: "가까운; 가까이; ~근처에", pos: "a./ad./prep.", phonetic: "/nɪr/", example: "My home is near the school." },
  "necessary": { meaning: "필요한, 필연적인", pos: "a.", phonetic: "/ˈnesəseri/", example: "Sleep is necessary for memory consolidation." },
  "necessity": { meaning: "필요성, 필수품", pos: "n.", phonetic: "/nəˈsesəti/", example: "Water is a primary life necessity." },
  "neck": { meaning: "목, 목덜미", pos: "n.", phonetic: "/nek/", example: "Wear a warm scarf around your neck." },
  "necklace": { meaning: "목걸이", pos: "n.", phonetic: "/ˈnekləs/", example: "A delicate silver heart necklace." },
  "negative": { meaning: "부정적인, 소극적인; 부정", pos: "a./n.", phonetic: "/ˈneɡətɪv/", example: "Overcome negative self-talk." },
  "neglect": { meaning: "소홀히 하다, 무시하다; 방치", pos: "v./n.", phonetic: "/nɪˈɡlekt/", example: "Never neglect foundational vocabulary." },
  "negotiate": { meaning: "협상하다, 절충하다", pos: "v.", phonetic: "/nɪˈɡoʊʃieɪt/", example: "Negotiate win-win agreements." },
  "neighbor": { meaning: "이웃, 이웃사람", pos: "n.", phonetic: "/ˈneɪbər/", example: "Be kind and polite to your neighbors." },
  "nest": { meaning: "둥지, 보금자리; 둥지를 틀다", pos: "n./v.", phonetic: "/nest/", example: "Birds build safe nests in tall trees." },
  "network": { meaning: "네트워크, 통신망, 인맥", pos: "n.", phonetic: "/ˈnetwɜːrk/", example: "Connect to the wireless network." },
  "neutral": { meaning: "중립적인, 공평한", pos: "a.", phonetic: "/ˈnuːtrəl/", example: "Remain neutral during debates." },
  "neutrality": { meaning: "중립, 중립성", pos: "n.", phonetic: "/nuːˈtræləti/", example: "Maintain strict scientific neutrality." },
  "never": { meaning: "결코 ~않다, 전혀 ~없다", pos: "ad.", phonetic: "/ˈnevər/", example: "Never give up on your dreams." },
  "nevertheless": { meaning: "그럼에도 불구하고", pos: "ad.", phonetic: "/ˌnevərðəˈles/", example: "It was tough; nevertheless, he persisted." },
  "new": { meaning: "새로운, 신제품의", pos: "a.", phonetic: "/nuː/", example: "Start each day with a new mindset." },
  "newspaper": { meaning: "신문", pos: "n.", phonetic: "/ˈnuːzpeɪpər/", example: "Read the daily English newspaper." },
  "nice": { meaning: "좋은, 멋진, 친절한", pos: "a.", phonetic: "/naɪs/", example: "Have a nice and productive day!" },
  "night": { meaning: "밤, 저녁", pos: "n.", phonetic: "/naɪt/", example: "Have a good night's rest." },
  "noble": { meaning: "고결한, 숭고한, 귀족의", pos: "a.", phonetic: "/ˈnoʊbl/", example: "Education is a noble pursuit." },
  "nomad": { meaning: "유목민, 방랑자", pos: "n.", phonetic: "/ˈnoʊmæd/", example: "Traditional desert nomads." },
  "noon": { meaning: "정오, 낮 12시", pos: "n.", phonetic: "/nuːn/", example: "Eat lunch at twelve noon." },
  "norm": { meaning: "규범, 표준, 기준", pos: "n.", phonetic: "/nɔːrm/", example: "Social norms guide polite behavior." },
  "north": { meaning: "북쪽, 북부; 북쪽의", pos: "n./a.", phonetic: "/nɔːrθ/", example: "Migrating birds fly north in spring." },
  "nose": { meaning: "코, 후각", pos: "n.", phonetic: "/noʊz/", example: "Breathe fresh air through your nose." },
  "notable": { meaning: "주목할 만한, 유명한", pos: "a.", phonetic: "/ˈnoʊtəbl/", example: "A notable achievement in language study." },
  "notebook": { meaning: "공책, 노트북 컴퓨터", pos: "n.", phonetic: "/ˈnoʊtbʊk/", example: "Write key vocabulary in your notebook." },
  "notice": { meaning: "알아차리다, 주목하다; 통지", pos: "v./n.", phonetic: "/ˈnoʊtɪs/", example: "Notice grammatical nuances." },
  "notion": { meaning: "개념, 관념, 생각", pos: "n.", phonetic: "/ˈnoʊʃn/", example: "Challenge outdated notions." },
  "nourish": { meaning: "영양분을 주다, 키우다", pos: "v.", phonetic: "/ˈnɜːrɪʃ/", example: "Nourish your mind with great books." },
  "novel": { meaning: "참신한, 새로운; 소설", pos: "a./n.", phonetic: "/ˈnɑːvl/", example: "Propose a novel scientific approach." },
  "novelty": { meaning: "새로움, 참신함", pos: "n.", phonetic: "/ˈnɑːvlti/", example: "The exciting novelty of educational AI." },
  "nuclear": { meaning: "원자력의, 핵의, 중심의", pos: "a.", phonetic: "/ˈnuːkliər/", example: "The power of nuclear energy." },
  "nuisance": { meaning: "골칫거리, 성가신 존재", pos: "n.", phonetic: "/ˈnuːsns/", example: "Spam emails are an annoying nuisance." },
  "numerous": { meaning: "수많은, 다수의", pos: "a.", phonetic: "/ˈnuːmərəs/", example: "Numerous examples illustrate the rule." },
  "nurse": { meaning: "간호사; 간호하다", pos: "n./v.", phonetic: "/nɜːrs/", example: "The kind nurse helped the patient." },
  "nurture": { meaning: "양육하다, 육성하다; 양육", pos: "v./n.", phonetic: "/ˈnɜːrtʃər/", example: "Nurture creativity in all students." },
  "nutrition": { meaning: "영양, 영양 섭취", pos: "n.", phonetic: "/nuˈtrɪʃn/", example: "Good nutrition fuels brain growth." },
  "oasis": { meaning: "오아시스, 안식처", pos: "n.", phonetic: "/oʊˈeɪsɪs/", example: "A green oasis in the desert." },
  "obedient": { meaning: "순종적인, 복종하는", pos: "a.", phonetic: "/əˈbiːdiənt/", example: "An obedient and well-trained puppy." },
  "obesity": { meaning: "비만, 과체중", pos: "n.", phonetic: "/oʊˈbiːsəti/", example: "Childhood obesity is a health concern." },
  "object": { meaning: "물체, 대상, 목적어; 반대하다", pos: "n./v.", phonetic: "/ˈɑːbdʒekt/", example: "Identify direct objects in sentences." },
  "objective": { meaning: "목표, 목적; 객관적인", pos: "n./a.", phonetic: "/əbˈdʒektɪv/", example: "Reach the 3,000 words study objective." },
  "obligate": { meaning: "의무를 지우다", pos: "v.", phonetic: "/ˈɑːblɪɡeɪt/", example: "Honor your promises diligently." },
  "obligation": { meaning: "의무, 책임", pos: "n.", phonetic: "/ˌɑːblɪˈɡeɪʃn/", example: "Fulfill your civic obligations." },
  "obscure": { meaning: "모호한, 잘 알려지지 않은", pos: "a.", phonetic: "/əbˈskjʊr/", example: "Clarify obscure vocabulary origins." },
  "observe": { meaning: "관찰하다, 준수하다", pos: "v.", phonetic: "/əbˈzɜːrv/", example: "Observe the experiment results closely." },
  "obstacle": { meaning: "장애물, 걸림돌", pos: "n.", phonetic: "/ˈɑːbstəkl/", example: "Overcome all obstacles on your path." },
  "obtain": { meaning: "얻다, 획득하다", pos: "v.", phonetic: "/əbˈteɪn/", example: "Obtain a high score through hard work." },
  "obvious": { meaning: "명백한, 분명한", pos: "a.", phonetic: "/ˈɑːbviəs/", example: "The correct quiz answer was obvious." },
  "occasion": { meaning: "때, 경우, 특별한 행사", pos: "n.", phonetic: "/əˈkeɪʒn/", example: "Celebrate on special occasions." },
  "occupy": { meaning: "차지하다, 점령하다", pos: "v.", phonetic: "/ˈɑːkjupaɪ/", example: "Study occupies three hours daily." },
  "occur": { meaning: "일어나다, 발생하다, 떠오르다", pos: "v.", phonetic: "/əˈkɜːr/", example: "A good idea occurred to me." },
  "occurrence": { meaning: "발생, 일어난 일", pos: "n.", phonetic: "/əˈkɜːrəns/", example: "A rare astronomical occurrence." },
  "ocean": { meaning: "대양, 바다", pos: "n.", phonetic: "/ˈoʊʃn/", example: "The vast blue Pacific Ocean." },
  "offense": { meaning: "위반, 범죄, 공격, 모욕", pos: "n.", phonetic: "/əˈfens/", example: "Plagiarism is a serious offense." },
  "offensive": { meaning: "모욕적인, 공격적인", pos: "a.", phonetic: "/əˈfensɪv/", example: "Never use offensive words." },
  "office": { meaning: "사무실, 직무실", pos: "n.", phonetic: "/ˈɔːfɪs/", example: "Teachers gather in the faculty office." },
  "official": { meaning: "공식적인; 공무원", pos: "a./n.", phonetic: "/əˈfɪʃl/", example: "The official school announcement." },
  "offspring": { meaning: "자식, 새끼, 성과", pos: "n.", phonetic: "/ˈɔːfsprɪŋ/", example: "Animals protect their offspring." },
  "often": { meaning: "자주, 종종", pos: "ad.", phonetic: "/ˈɔːfn/", example: "Review vocabulary flashcards often." },
  "oil": { meaning: "기름, 오일, 석유", pos: "n.", phonetic: "/ɔɪl/", example: "Pour olive oil on the fresh salad." },
  "old": { meaning: "늙은, 나이 든, 오래된", pos: "a.", phonetic: "/oʊld/", example: "Respect elderly wise people." },
  "omit": { meaning: "생략하다, 빼다", pos: "v.", phonetic: "/əˈmɪt/", example: "Do not omit any test questions." },
  "ongoing": { meaning: "진행 중인, 지속되는", pos: "a.", phonetic: "/ˈɑːnɡoʊɪŋ/", example: "Ongoing vocabulary practice." },
  "onion": { meaning: "양파", pos: "n.", phonetic: "/ˈʌnjən/", example: "Chop sweet onions for the stew." },
  "open": { meaning: "열다; 열려 있는", pos: "v./a.", phonetic: "/ˈoʊpən/", example: "Open the book to page ten." },
  "operate": { meaning: "작동하다, 운영하다, 수술하다", pos: "v.", phonetic: "/ˈɑːpəreɪt/", example: "Operate the app intuitively." },
  "opponent": { meaning: "상대, 반대자", pos: "n.", phonetic: "/əˈpoʊnənt/", example: "Respect your debate opponent." },
  "opportune": { meaning: "적절한, 시기적절한", pos: "a.", phonetic: "/ˌɑːpərˈtuːn/", example: "An opportune moment to study." },
  "opportunity": { meaning: "기회", pos: "n.", phonetic: "/ˌɑːpərˈtuːnəti/", example: "Seize every learning opportunity." },
  "oppose": { meaning: "반대하다, 겨루다", pos: "v.", phonetic: "/əˈpoʊz/", example: "Oppose injustice wherever found." },
  "opposite": { meaning: "반대의; 반대편의", pos: "a./prep.", phonetic: "/ˈɑːpəzɪt/", example: "Hot is the opposite of cold." },
  "oppress": { meaning: "억압하다, 탄압하다", pos: "v.", phonetic: "/əˈpres/", example: "Never oppress the vulnerable." },
  "optimal": { meaning: "최적의, 최선의", pos: "a.", phonetic: "/ˈɑːptɪməl/", example: "Find your optimal study hours." },
  "optimistic": { meaning: "낙관적인, 긍정적인", pos: "a.", phonetic: "/ˌɑːptɪˈmɪstɪk/", example: "Maintain an optimistic outlook on life." },
  "optimize": { meaning: "최적화하다", pos: "v.", phonetic: "/ˈɑːptɪmaɪz/", example: "Optimize your study schedule." },
  "option": { meaning: "선택지, 선택권, 옵션", pos: "n.", phonetic: "/ˈɑːpʃn/", example: "Consider every viable study option." },
  "optional": { meaning: "선택적인", pos: "a.", phonetic: "/ˈɑːpʃənl/", example: "Optional extra credit questions." },
  "oral": { meaning: "구두의, 입의", pos: "a.", phonetic: "/ˈɔːrəl/", example: "Practice for the oral English test." },
  "orange": { meaning: "오렌지, 주황색; 주황색의", pos: "n./a.", phonetic: "/ˈɔːrɪndʒ/", example: "Eat sweet and sour oranges." },
  "orbit": { meaning: "궤도를 돌다; 궤도", pos: "v./n.", phonetic: "/ˈɔːrbɪt/", example: "The Moon orbits the Earth." },
  "ordinary": { meaning: "보통의, 평범한, 일상의", pos: "a.", phonetic: "/ˈɔːrdəneri/", example: "Ordinary people achieving extraordinary deeds." },
  "organ": { meaning: "장기, 기관, 오르간", pos: "n.", phonetic: "/ˈɔːrɡən/", example: "The brain is a vital bodily organ." },
  "organic": { meaning: "유기농의, 유기체의", pos: "a.", phonetic: "/ɔːrˈɡænɪk/", example: "Eat fresh organic vegetables." },
  "organize": { meaning: "조직하다, 정리하다", pos: "v.", phonetic: "/ˈɔːrɡənaɪz/", example: "Organize vocabulary into neat folders." },
  "orient": { meaning: "지향하게 하다, 적응시키다; 동양", pos: "v./n.", phonetic: "/ˈɔːrient/", example: "Orient lessons toward practical communication." },
  "oriental": { meaning: "동양의, 동양적인", pos: "a.", phonetic: "/ˌɔːriˈentl/", example: "Admire traditional oriental art." },
  "origin": { meaning: "기원, 유래, 출신", pos: "n.", phonetic: "/ˈɔːrɪdʒɪn/", example: "Study the historical origin of words." },
  "original": { meaning: "독창적인, 원래의; 원작", pos: "a./n.", phonetic: "/əˈrɪdʒənl/", example: "Write an original essay." },
  "ornament": { meaning: "장식품; 장식하다", pos: "n./v.", phonetic: "/ˈɔːrnəmənt/", example: "Hang sparkling holiday ornaments." },
  "outcome": { meaning: "결과, 성과", pos: "n.", phonetic: "/ˈaʊtkʌm/", example: "A magnificent quiz outcome." },
  "outline": { meaning: "개요, 윤곽; 요약하다", pos: "n./v.", phonetic: "/ˈaʊtlaɪn/", example: "Write an outline before drafting." },
  "outlook": { meaning: "전망, 견해, 경치", pos: "n.", phonetic: "/ˈaʊtlʊk/", example: "A bright future academic outlook." },
  "output": { meaning: "출력, 생산량; 출력하다", pos: "n./v.", phonetic: "/ˈaʊtpʊt/", example: "Active speaking is language output." },
  "outright": { meaning: "완전한, 노골적인; 완전히", pos: "a./ad.", phonetic: "/ˈaʊtraɪt/", example: "Win an outright victory." },
  "outspoken": { meaning: "솔직한, 거침없이 말하는", pos: "a.", phonetic: "/aʊtˈspoʊkən/", example: "An outspoken advocate for education." },
  "outward": { meaning: "겉보기의, 밖으로 향하는", pos: "a./ad.", phonetic: "/ˈaʊtwərd/", example: "Focus on inner growth, not outward look." },
  "outweigh": { meaning: "~보다 더 중요하다", pos: "v.", phonetic: "/ˌaʊtˈweɪ/", example: "Benefits far outweigh the costs." },
  "overall": { meaning: "전반적인, 전체의; 전반적으로", pos: "a./ad.", phonetic: "/ˌoʊvərˈɔːl/", example: "Overall reading comprehension improved." },
  "overcome": { meaning: "극복하다, 이겨내다", pos: "v.", phonetic: "/ˌoʊvərˈkʌm/", example: "Overcome fear through practice." },
  "overland": { meaning: "육로의, 육로로", pos: "a./ad.", phonetic: "/ˈoʊvərlænd/", example: "Travel overland across the continent." },
  "overlap": { meaning: "겹치다, 중복되다; 중복", pos: "v./n.", phonetic: "/ˌoʊvərˈlæp/", example: "Schedule dates without overlap." },
  "overload": { meaning: "과부하를 주다; 과부하", pos: "v./n.", phonetic: "/ˌoʊvərˈloʊd/", example: "Avoid cognitive memory overload." },
  "overlook": { meaning: "간과하다, 내려다보다", pos: "v.", phonetic: "/ˌoʊvərˈlʊk/", example: "Do not overlook simple errors." },
  "overseas": { meaning: "해외의, 외국의; 해외로", pos: "a./ad.", phonetic: "/ˌoʊvərˈsiːz/", example: "Study overseas in college." },
  "oversee": { meaning: "감독하다, 관리하다", pos: "v.", phonetic: "/ˌoʊvərˈsiː/", example: "Oversee the school science fair." },
  "overthrow": { meaning: "전복시키다, 무너뜨리다", pos: "v.", phonetic: "/ˌoʊvərˈθroʊ/", example: "Overthrow bad habits." },
  "overwhelm": { meaning: "압도하다, 당황하게 하다", pos: "v.", phonetic: "/ˌoʊvərˈwelm/", example: "Step-by-step study prevents being overwhelmed." },
  "owe": { meaning: "빚지고 있다, 덕분이다", pos: "v.", phonetic: "/oʊ/", example: "I owe my success to my teachers." },
  "pace": { meaning: "속도, 걸음; 보폭을 맞추다", pos: "n./v.", phonetic: "/peɪs/", example: "Study at your own comfortable pace." },
  "package": { meaning: "소포, 꾸러미, 패키지", pos: "n.", phonetic: "/ˈpækɪdʒ/", example: "Receive a package of new books." },
  "pain": { meaning: "고통, 아픔, 수고", pos: "n.", phonetic: "/peɪn/", example: "No pain, no gain." },
  "paint": { meaning: "페인트칠하다, 그림을 그리다; 물감", pos: "v./n.", phonetic: "/peɪnt/", example: "Paint a picture with watercolors." },
  "painter": { meaning: "화가, 페인트공", pos: "n.", phonetic: "/ˈpeɪntər/", example: "The painter created a masterwork." },
  "palace": { meaning: "궁전, 왕궁", pos: "n.", phonetic: "/ˈpæləs/", example: "Visit Gyeongbokgung Palace in Seoul." },
  "panel": { meaning: "패널, 토론자단, 판자", pos: "n.", phonetic: "/ˈpænl/", example: "A panel of expert educators." },
  "panic": { meaning: "공황, 극심한 공포; 당황하다", pos: "n./v.", phonetic: "/ˈpænɪk/", example: "Don't panic during challenging exams." },
  "pants": { meaning: "바지", pos: "n.", phonetic: "/pænts/", example: "Wear comfortable blue pants." },
  "paper": { meaning: "종이, 서류, 신문", pos: "n.", phonetic: "/ˈpeɪpər/", example: "Write notes on clean white paper." },
  "paradise": { meaning: "낙원, 천국", pos: "n.", phonetic: "/ˈpærədaɪs/", example: "A peaceful nature paradise." },
  "paradox": { meaning: "역설, 패러독스", pos: "n.", phonetic: "/ˈpærədɑːks/", example: "Explore the paradox of time." },
  "paragraph": { meaning: "문단, 단락, 절", pos: "n.", phonetic: "/ˈpærəɡræf/", example: "Summarize each paragraph in one sentence." },
  "parallel": { meaning: "평행의, 유사한; 유사점", pos: "a./n.", phonetic: "/ˈpærəlel/", example: "Draw two parallel lines." },
  "parameter": { meaning: "매개변수, 기준 한도", pos: "n.", phonetic: "/pəˈræmɪtər/", example: "Set test scoring parameters." },
  "paramount": { meaning: "가장 중요한, 최고의", pos: "a.", phonetic: "/ˈpærəmaʊnt/", example: "Daily practice is of paramount importance." },
  "paraphrase": { meaning: "바꿔 쓰다; 다른 말로 바꿈", pos: "v./n.", phonetic: "/ˈpærəfreɪz/", example: "Paraphrase the main idea in your words." },
  "parent": { meaning: "부모, 어버이", pos: "n.", phonetic: "/ˈperənt/", example: "Love and respect your parents." },
  "park": { meaning: "공원; 주차하다", pos: "n./v.", phonetic: "/pɑːrk/", example: "Take a walk in the green park." },
  "partake": { meaning: "참가하다, 함께 나누다", pos: "v.", phonetic: "/pɑːrˈteɪk/", example: "Partake in educational games." },
  "participate": { meaning: "참여하다, 참가하다", pos: "v.", phonetic: "/pɑːrˈtɪsɪpeɪt/", example: "Participate actively in class." },
  "particle": { meaning: "입자, 미립자", pos: "n.", phonetic: "/ˈpɑːrtɪkl/", example: "Light behaves as wave and particle." },
  "particular": { meaning: "특정한, 까다로운", pos: "a.", phonetic: "/pərˈtɪkjələr/", example: "Pay attention to particular grammar rules." },
  "partner": { meaning: "파트너, 동반자; 협력하다", pos: "n./v.", phonetic: "/ˈpɑːrtnər/", example: "Study with your best partner." },
  "party": { meaning: "파티, 모임, 정당", pos: "n.", phonetic: "/ˈpɑːrti/", example: "Celebrate at the birthday party." },
  "pass": { meaning: "지나가다, 합격하다, 건네다; 통행증", pos: "v./n.", phonetic: "/pæs/", example: "Work hard to pass the exam." },
  "passage": { meaning: "지문, 구절, 통로, 통행", pos: "n.", phonetic: "/ˈpæsɪdʒ/", example: "Read the reading passage attentively." },
  "passion": { meaning: "열정, 열의", pos: "n.", phonetic: "/ˈpæʃn/", example: "Pursue learning with passion." },
  "passive": { meaning: "수동적인, 소극적인", pos: "a.", phonetic: "/ˈpæsɪv/", example: "Shift from passive to active study." },
  "passport": { meaning: "여권, 통행증", pos: "n.", phonetic: "/ˈpæspɔːrt/", example: "Check your passport expiration date." },
  "pasture": { meaning: "목초지, 방목장", pos: "n.", phonetic: "/ˈpæstʃər/", example: "Cows grazing on the pasture." },
  "path": { meaning: "경로, 길, 방향", pos: "n.", phonetic: "/pæθ/", example: "Choose the path of continuous learning." },
  "patience": { meaning: "인내, 끈기", pos: "n.", phonetic: "/ˈpeɪʃns/", example: "Language learning requires patience." },
  "patient": { meaning: "인내심 있는; 환자", pos: "a./n.", phonetic: "/ˈpeɪʃnt/", example: "Be patient with your learning pace." },
  "patriot": { meaning: "애국자", pos: "n.", phonetic: "/ˈpeɪtriət/", example: "Honoring national historical patriots." },
  "patron": { meaning: "후원자, 단골손님", pos: "n.", phonetic: "/ˈpeɪtrən/", example: "Patron of arts and sciences." },
  "pattern": { meaning: "양식, 패턴, 무늬", pos: "n.", phonetic: "/ˈpætərn/", example: "Identify recurring sentence patterns." },
  "pause": { meaning: "잠시 멈추다; 휴지", pos: "v./n.", phonetic: "/pɔːz/", example: "Pause and reflect on the text." },
  "pavement": { meaning: "인도, 포장도로", pos: "n.", phonetic: "/ˈpeɪvmənt/", example: "Walk safely on the sidewalk pavement." },
  "payload": { meaning: "탑재 화물, 탑재량", pos: "n.", phonetic: "/ˈpeɪloʊd/", example: "Rocket scientific satellite payload." },
  "peacetime": { meaning: "평화시, 평시", pos: "n.", phonetic: "/ˈpiːstaɪm/", example: "Build prosperity during peacetime." },
  "peak": { meaning: "정점, 최고조, 산봉우리", pos: "n.", phonetic: "/piːk/", example: "Reach the peak of academic performance." },
  "peculiar": { meaning: "특이한, 독특한", pos: "a.", phonetic: "/pɪˈkjuːliər/", example: "A peculiar and fascinating nuance." },
  "pedal": { meaning: "페달; 페달을 밟다", pos: "n./v.", phonetic: "/ˈpedl/", example: "Push bicycle pedals smoothly." },
  "peer": { meaning: "동료, 또래; 자세히 보다", pos: "n./v.", phonetic: "/pɪr/", example: "Help peers learn new vocabulary." },
  "pen": { meaning: "펜, 만년필", pos: "n.", phonetic: "/pen/", example: "Write with a smooth blue ink pen." },
  "penalty": { meaning: "벌칙, 처벌, 페널티", pos: "n.", phonetic: "/ˈpenəlti/", example: "A soccer penalty kick." },
  "pencil": { meaning: "연필", pos: "n.", phonetic: "/ˈpensl/", example: "Sharpen your pencil before class." },
  "pendulum": { meaning: "진자, 흔들리는 추", pos: "n.", phonetic: "/ˈpendʒələm/", example: "The clock pendulum swings evenly." },
  "penetrate": { meaning: "관통하다, 꿰뚫어 보다", pos: "v.", phonetic: "/ˈpenətreɪt/", example: "Sunlight penetrates deep clear water." },
  "pension": { meaning: "연금, 퇴직금", pos: "n.", phonetic: "/ˈpenʃn/", example: "Plan for retirement pension funds." },
  "people": { meaning: "사람들, 국민, 민족", pos: "n.", phonetic: "/ˈpiːpl/", example: "Many people gathered in the hall." },
  "perceive": { meaning: "인식하다, 감지하다", pos: "v.", phonetic: "/pərˈsiːv/", example: "Perceive subtle differences in meaning." },
  "percentage": { meaning: "백분율, 비율", pos: "n.", phonetic: "/pərˈsentɪdʒ/", example: "A high percentage of correct answers." },
  "perception": { meaning: "인식, 지각, 통찰", pos: "n.", phonetic: "/pərˈsepʃn/", example: "Sharpen your sensory perception." },
  "perennial": { meaning: "영구한, 다년생의", pos: "a.", phonetic: "/pəˈreniəl/", example: "Perennial garden flowers." },
  "perfect": { meaning: "완벽한; 완벽하게 하다", pos: "a./v.", phonetic: "/ˈpɜːrfɪkt/", example: "Score a perfect 100 on the quiz." },
  "perform": { meaning: "수행하다, 공연하다", pos: "v.", phonetic: "/pərˈfɔːrm/", example: "Perform well in all school subjects." },
  "perfume": { meaning: "향수, 향기", pos: "n.", phonetic: "/ˈpɜːrfjuːm/", example: "A pleasant floral perfume scent." },
  "period": { meaning: "기간, 시기, 마침표, 교시", pos: "n.", phonetic: "/ˈpɪriəd/", example: "The third period English class." },
  "periodic": { meaning: "주기적인, 정기적인", pos: "a.", phonetic: "/ˌpɪriˈɑːdɪk/", example: "Periodic review stops forgetting." },
  "permanent": { meaning: "영구적인, 영속하는", pos: "a.", phonetic: "/ˈpɜːrmənənt/", example: "Acquire permanent vocabulary knowledge." },
  "permission": { meaning: "허가, 허락, 승인", pos: "n.", phonetic: "/pərˈmɪʃn/", example: "Ask the teacher for permission." },
  "permit": { meaning: "허가하다, 허용하다; 허가증", pos: "v./n.", phonetic: "/pərˈmɪt/", example: "Weather permitting, we will hike." },
  "perpetual": { meaning: "끊임없는, 영구의", pos: "a.", phonetic: "/pərˈpetʃuəl/", example: "Perpetual motion machines are impossible." },
  "persist": { meaning: "지속하다, 고집하다", pos: "v.", phonetic: "/pərˈsɪst/", example: "Persist until you reach mastery." },
  "perspective": { meaning: "관점, 시각, 원근법", pos: "n.", phonetic: "/pərˈspektɪv/", example: "Broaden your global perspective." },
  "persuade": { meaning: "설득하다, 납득시키다", pos: "v.", phonetic: "/pərˈsweɪd/", example: "Persuade others with logic and facts." },
  "pessimistic": { meaning: "비관적인, 염세적인", pos: "a.", phonetic: "/ˌpesɪˈmɪstɪk/", example: "Avoid adopting a pessimistic attitude." },
  "phase": { meaning: "단계, 국면, 양상", pos: "n.", phonetic: "/feɪz/", example: "The initial phase of language learning." },
  "phenomenon": { meaning: "현상, 경이로운 것", pos: "n.", phonetic: "/fəˈnɑːmɪnən/", example: "A remarkable natural phenomenon." },
  "philosopher": { meaning: "철학자", pos: "n.", phonetic: "/fəˈlɑːsəfər/", example: "Socrates was a famous philosopher." },
  "philosophy": { meaning: "철학, 인생관", pos: "n.", phonetic: "/fəˈlɑːsəfi/", example: "Develop a sound life philosophy." },
  "phrase": { meaning: "구, 어구; 말로 표현하다", pos: "n./v.", phonetic: "/freɪz/", example: "Learn essential English phrases." },
  "physical": { meaning: "육체의, 물리적인, 물질의", pos: "a.", phonetic: "/ˈfɪzɪkl/", example: "Physical education keeps you healthy." },
  "physics": { meaning: "물리학", pos: "n.", phonetic: "/ˈfɪzɪks/", example: "Newtonian laws of classical physics." },
  "piano": { meaning: "피아노", pos: "n.", phonetic: "/piˈænoʊ/", example: "Play a Mozart melody on the piano." },
  "picture": { meaning: "사진, 그림; 상상하다", pos: "n./v.", phonetic: "/ˈpɪktʃər/", example: "A colorful picture of mountains." },
  "pig": { meaning: "돼지", pos: "n.", phonetic: "/pɪɡ/", example: "Pigs live on the farm." },
  "pilot": { meaning: "조종사, 비행사; 조종하다", pos: "n./v.", phonetic: "/ˈpaɪlət/", example: "The airline pilot landed safely." },
  "pink": { meaning: "분홍색의; 분홍색", pos: "a./n.", phonetic: "/pɪŋk/", example: "Beautiful pink cherry blossoms." },
  "pioneer": { meaning: "개척자, 선구자; 개척하다", pos: "n./v.", phonetic: "/ˌpaɪəˈnɪr/", example: "Pioneers in artificial intelligence." },
  "pizza": { meaning: "피자", pos: "n.", phonetic: "/ˈpiːtsə/", example: "Eat hot and cheesy pizza." },
  "place": { meaning: "장소, 곳, 위치; 놓다", pos: "n./v.", phonetic: "/pleɪs/", example: "This library is a quiet place to study." },
  "plague": { meaning: "전염병, 괴롭힘; 괴롭히다", pos: "n./v.", phonetic: "/pleɪɡ/", example: "The black plague in Europe." },
  "plane": { meaning: "비행기, 평면", pos: "n.", phonetic: "/pleɪn/", example: "Travel abroad by plane." },
  "planet": { meaning: "행성", pos: "n.", phonetic: "/ˈplænɪt/", example: "Earth is our precious blue planet." },
  "plant": { meaning: "식물, 공장; 심다", pos: "n./v.", phonetic: "/plænt/", example: "Water the green houseplants." },
  "plausible": { meaning: "그럴듯한, 타당성 있는", pos: "a.", phonetic: "/ˈplɔːzəbl/", example: "A plausible scientific hypothesis." },
  "play": { meaning: "놀다, 연주하다, 경기하다; 연극", pos: "v./n.", phonetic: "/pleɪ/", example: "Play soccer with classmates." },
  "plea": { meaning: "간청, 탄원, 변명", pos: "n.", phonetic: "/pliː/", example: "A passionate plea for environmental conservation." },
  "pleasure": { meaning: "기쁨, 즐거움", pos: "n.", phonetic: "/ˈpleʒər/", example: "Reading books for pure pleasure." },
  "pledge": { meaning: "서약하다; 맹세, 서약", pos: "v./n.", phonetic: "/pledʒ/", example: "Pledge to complete daily goals." },
  "plentiful": { meaning: "풍부한, 많은", pos: "a.", phonetic: "/ˈplentɪfl/", example: "A plentiful harvest of wisdom." },
  "plenty": { meaning: "풍부함, 다량", pos: "n.", phonetic: "/ˈplenti/", example: "Drink plenty of clean water." },
  "plight": { meaning: "곤경, 역경", pos: "n.", phonetic: "/plaɪt/", example: "Help people in economic plight." },
  "plot": { meaning: "줄거리, 음모; 계획하다", pos: "n./v.", phonetic: "/plɑːt/", example: "The intricate plot of the mystery novel." },
  "plumber": { meaning: "배관공", pos: "n.", phonetic: "/ˈplʌmər/", example: "The plumber repaired the leaking pipe." },
  "plunge": { meaning: "뛰어들다, 급락하다; 뛰어듦", pos: "v./n.", phonetic: "/plʌndʒ/", example: "Plunge into intensive study." },
  "plural": { meaning: "복수의; 복수형", pos: "a./n.", phonetic: "/ˈplʊrəl/", example: "'Children' is the plural of 'child'." },
  "pocket": { meaning: "주머니, 포켓", pos: "n.", phonetic: "/ˈpɑːkɪt/", example: "Put your keys inside your pocket." },
  "poem": { meaning: "시(한 편)", pos: "n.", phonetic: "/ˈpoʊəm/", example: "Read a lyrical English poem." },
  "poet": { meaning: "시인", pos: "n.", phonetic: "/ˈpoʊət/", example: "The poet wrote inspiring verses." },
  "poetry": { meaning: "시(문학 장르)", pos: "n.", phonetic: "/ˈpoʊətri/", example: "Appreciate classical English poetry." },
  "pointed": { meaning: "뾰족한, 날카로운, 정곡을 찌르는", pos: "a.", phonetic: "/ˈpɔɪntɪd/", example: "A pointed and insightful question." },
  "polar": { meaning: "극지의, 정반대의", pos: "a.", phonetic: "/ˈpoʊlər/", example: "Polar ice caps in Antarctica." },
  "police": { meaning: "경찰, 치안대", pos: "n.", phonetic: "/pəˈliːs/", example: "Police officers protect our safety." },
  "policy": { meaning: "정책, 방침, 보험증권", pos: "n.", phonetic: "/ˈpɑːləsi/", example: "School library usage policy." },
  "polish": { meaning: "닦다, 다듬다, 세련되게 하다", pos: "v.", phonetic: "/ˈpɑːlɪʃ/", example: "Polish your writing draft." },
  "polite": { meaning: "공손한, 예의 바른", pos: "a.", phonetic: "/pəˈlaɪt/", example: "Always use polite English expressions." },
  "political": { meaning: "정치적인, 정당의", pos: "a.", phonetic: "/pəˈlɪtɪkl/", example: "Study political science systems." },
  "poll": { meaning: "여론조사, 투표; 여론조사를 하다", pos: "n./v.", phonetic: "/poʊl/", example: "Public opinion polls." },
  "pollute": { meaning: "오염시키다, 더럽히다", pos: "v.", phonetic: "/pəˈluːt/", example: "Factories must not pollute rivers." },
  "pollution": { meaning: "오염, 공해", pos: "n.", phonetic: "/pəˈluːʃn/", example: "Reduce environmental air pollution." },
  "ponder": { meaning: "숙고하다, 곰곰이 생각하다", pos: "v.", phonetic: "/ˈpɑːndər/", example: "Ponder deep philosophical questions." },
  "pool": { meaning: "수영장, 웅덩이, 모으다", pos: "n./v.", phonetic: "/puːl/", example: "Swim in the school swimming pool." },
  "poor": { meaning: "가난한, 불쌍한, 서투른", pos: "a.", phonetic: "/pʊr/", example: "Help poor neighbors in need." },
  "pop": { meaning: "펑 터지다; 대중음악, 탄산음료", pos: "v./n.", phonetic: "/pɑːp/", example: "Balloons pop with a loud noise." },
  "popular": { meaning: "인기 있는, 대중적인", pos: "a.", phonetic: "/ˈpɑːpjələr/", example: "A popular English vocabulary quiz game." },
  "populate": { meaning: "거주하다, 살다", pos: "v.", phonetic: "/ˈpɑːpjuleɪt/", example: "Populate cities with parks." },
  "population": { meaning: "인구, 주민", pos: "n.", phonetic: "/ˌpɑːpjuˈleɪʃn/", example: "The global human population." },
  "porcelain": { meaning: "자기, 도자기", pos: "n.", phonetic: "/ˈpɔːrsəlɪn/", example: "Traditional blue and white porcelain." },
  "portable": { meaning: "휴대용의, 간편한", pos: "a.", phonetic: "/ˈpɔːrtəbl/", example: "A portable mobile vocabulary app." },
  "portion": { meaning: "부분, 몫, 1인분", pos: "n.", phonetic: "/ˈpɔːrʃn/", example: "Dedicate a portion of each day to study." },
  "portrait": { meaning: "초상화, 인물사진", pos: "n.", phonetic: "/ˈpɔːrtrət/", example: "Paint a realistic portrait." },
  "portray": { meaning: "묘사하다, 그리다", pos: "v.", phonetic: "/pɔːrˈtreɪ/", example: "Portray historical events accurately." },
  "pose": { meaning: "제기하다, 포즈를 취하다; 자세", pos: "v./n.", phonetic: "/poʊz/", example: "Pose an intriguing question." },
  "positive": { meaning: "긍정적인, 확실한", pos: "a.", phonetic: "/ˈpɑːzətɪv/", example: "Maintain a cheerful positive attitude." },
  "possess": { meaning: "소유하다, 지니다", pos: "v.", phonetic: "/pəˈzes/", example: "Possess a rich vocabulary." },
  "post": { meaning: "우편, 직책, 기둥; 게시하다", pos: "n./v.", phonetic: "/poʊst/", example: "Post a notice on the bulletin board." },
  "postman": { meaning: "우체부, 집배원", pos: "n.", phonetic: "/ˈpoʊstmən/", example: "The friendly postman delivers mail." },
  "postpone": { meaning: "연기하다, 미루다", pos: "v.", phonetic: "/poʊˈspoʊn/", example: "Never postpone today's study until tomorrow." },
  "posture": { meaning: "자세, 태도; 자세를 취하다", pos: "n./v.", phonetic: "/ˈpɑːstʃər/", example: "Maintain good sitting posture while studying." },
  "potato": { meaning: "감자", pos: "n.", phonetic: "/pəˈteɪtoʊ/", example: "Bake sweet potatoes in the oven." },
  "potential": { meaning: "잠재력, 가능성; 잠재적인", pos: "n./a.", phonetic: "/pəˈtenʃl/", example: "Unlock your full learning potential." },
  "poverty": { meaning: "빈곤, 가난", pos: "n.", phonetic: "/ˈpɑːvərti/", example: "Eradicate global poverty through education." },
  "practical": { meaning: "실용적인, 실질적인", pos: "a.", phonetic: "/ˈpræktɪkl/", example: "Learn practical everyday English." },
  "practice": { meaning: "연습, 실천, 관행; 연습하다", pos: "n./v.", phonetic: "/ˈpræktɪs/", example: "Practice makes perfect." },
  "praise": { meaning: "칭찬하다; 칭찬, 찬사", pos: "v./n.", phonetic: "/preɪz/", example: "Praise students for steady efforts." },
  "pray": { meaning: "기도하다, 간청하다", pos: "v.", phonetic: "/preɪ/", example: "Pray for peace and happiness." },
  "prayer": { meaning: "기도, 기도문", pos: "n.", phonetic: "/prer/", example: "A sincere prayer of gratitude." },
  "precaution": { meaning: "예방 조치, 조심", pos: "n.", phonetic: "/prɪˈkɔːʃn/", example: "Take safety precautions in science labs." },
  "precede": { meaning: "~에 앞서다, 선행하다", pos: "v.", phonetic: "/prɪˈsiːd/", example: "Preparation must precede performance." },
  "precinct": { meaning: "구역, 선거구", pos: "n.", phonetic: "/ˈpriːsɪŋkt/", example: "The local community voting precinct." },
  "precious": { meaning: "귀중한, 값비싼", pos: "a.", phonetic: "/ˈpreʃəs/", example: "Time is our most precious asset." },
  "precise": { meaning: "정확한, 정밀한", pos: "a.", phonetic: "/prɪˈsaɪs/", example: "Give precise and clear definitions." },
  "predator": { meaning: "포식자, 육식 동물", pos: "n.", phonetic: "/ˈpredətər/", example: "Lions are top ecosystem predators." },
  "predict": { meaning: "예측하다, 예견하다", pos: "v.", phonetic: "/prɪˈdɪkt/", example: "Predict future technology trends." },
  "predominant": { meaning: "지배적인, 우세한", pos: "a.", phonetic: "/prɪˈdɑːmɪnənt/", example: "The predominant language in global commerce." },
  "preface": { meaning: "서문, 머리말", pos: "n.", phonetic: "/ˈprefəs/", example: "Read the book author's preface." },
  "prefer": { meaning: "선호하다, 더 좋아하다", pos: "v.", phonetic: "/prɪˈfɜːr/", example: "I prefer interactive quiz learning." },
  "prejudice": { meaning: "편견, 선입견", pos: "n.", phonetic: "/ˈpredʒədɪs/", example: "Overcome cultural prejudice through dialogue." },
  "premiere": { meaning: "초연, 개봉; 초연하다", pos: "n./v.", phonetic: "/prɪˈmɪr/", example: "Attend the movie world premiere." },
  "premise": { meaning: "전제, 가설", pos: "n.", phonetic: "/ˈpremɪs/", example: "A logical premise leads to valid truth." },
  "premium": { meaning: "보험료, 할증금; 고급의", pos: "n./a.", phonetic: "/ˈpriːmiəm/", example: "Premium quality English study cards." },
  "prepare": { meaning: "준비하다, 대비하다", pos: "v.", phonetic: "/prɪˈper/", example: "Prepare well for the upcoming exam." },
  "prescribe": { meaning: "처방하다, 규정하다", pos: "v.", phonetic: "/prɪˈskraɪb/", example: "Doctors prescribe medicine for illness." },
  "presence": { meaning: "존재, 출석, 풍채", pos: "n.", phonetic: "/ˈprezns/", example: "A calm and reassuring presence." },
  "preserve": { meaning: "보존하다, 지키다; 보호구역", pos: "v./n.", phonetic: "/prɪˈzɜːrv/", example: "Preserve clean natural environments." },
  "presume": { meaning: "추정하다, 상정하다", pos: "v.", phonetic: "/prɪˈzuːm/", example: "Presume innocent until proven guilty." },
  "pretty": { meaning: "예쁜, 귀여운; 꽤, 매우", pos: "a./ad.", phonetic: "/ˈprɪti/", example: "A pretty flower blooms in spring." },
  "prevail": { meaning: "만연하다, 승리하다", pos: "v.", phonetic: "/prɪˈveɪl/", example: "Truth and justice will prevail." },
  "prevalent": { meaning: "만연한, 널리 퍼진", pos: "a.", phonetic: "/ˈprevələnt/", example: "Smartphone usage is prevalent among teens." },
  "prevent": { meaning: "예방하다, 막다", pos: "v.", phonetic: "/prɪˈvent/", example: "Prevent memory loss with spaced repetition." },
  "preventive": { meaning: "예방의, 방지하는", pos: "a.", phonetic: "/prɪˈventɪv/", example: "Preventive healthcare and exercise." },
  "previous": { meaning: "이전의, 앞선", pos: "a.", phonetic: "/ˈpriːviəs/", example: "Review the previous day's vocabulary." },
  "prey": { meaning: "먹이, 사냥감; 잡아먹다", pos: "n./v.", phonetic: "/preɪ/", example: "Eagles hunt small prey." },
  "primary": { meaning: "주요한, 최초의, 초등의", pos: "a.", phonetic: "/ˈpraɪmeri/", example: "Primary school education foundations." },
  "prime": { meaning: "주요한, 최고의; 소수(수학)", pos: "a./n.", phonetic: "/praɪm/", example: "Prime numbers like 2, 3, 5, 7." },
  "primitive": { meaning: "원시의, 초기의", pos: "a.", phonetic: "/ˈprɪmətɪv/", example: "Ancient primitive stone tools." },
  "principal": { meaning: "주요한; 교장, 원금", pos: "a./n.", phonetic: "/ˈprɪnsəpl/", example: "The high school principal gave a speech." },
  "principle": { meaning: "원리, 원칙, 신조", pos: "n.", phonetic: "/ˈprɪnsəpl/", example: "Stick to your moral principles." },
  "prior": { meaning: "이전의, 먼저의", pos: "a.", phonetic: "/ˈpraɪər/", example: "No prior experience is required." },
  "priority": { meaning: "우선순위, 우선권", pos: "n.", phonetic: "/praɪˈɔːrəti/", example: "Make daily English study your top priority." },
  "privacy": { meaning: "사생활, 프라이버시", pos: "n.", phonetic: "/ˈpraɪvəsi/", example: "Protect your online digital privacy." },
  "privilege": { meaning: "특권, 영광; 특권을 주다", pos: "n./v.", phonetic: "/ˈprɪvəlɪdʒ/", example: "It is a privilege to teach eager learners." },
  "probability": { meaning: "확률, 개연성", pos: "n.", phonetic: "/ˌprɑːbəˈbɪləti/", example: "Calculate the probability of success." },
  "probe": { meaning: "면밀히 조사하다; 탐침, 탐사선", pos: "v./n.", phonetic: "/proʊb/", example: "Space probes explore Mars." },
  "procedure": { meaning: "절차, 순서, 수술", pos: "n.", phonetic: "/prəˈsiːdʒər/", example: "Follow the standard scientific procedure." },
  "proceed": { meaning: "진행하다, 나아가다", pos: "v.", phonetic: "/proʊˈsiːd/", example: "Proceed to the next quiz level." },
  "process": { meaning: "과정, 절차; 처리하다", pos: "n./v.", phonetic: "/ˈprɑːses/", example: "Learning is a gradual process." },
  "proclaim": { meaning: "선언하다, 공포하다", pos: "v.", phonetic: "/prəˈkleɪm/", example: "Proclaim the 3,000 word mastery milestone!" },
  "produce": { meaning: "생산하다, 낳다; 농산물", pos: "v./n.", phonetic: "/prəˈduːs/", example: "Hard work produces rewarding outcomes." },
  "profession": { meaning: "직업, 전문직", pos: "n.", phonetic: "/prəˈfeʃn/", example: "The teaching profession." },
  "profile": { meaning: "프로필, 옆모습, 개요", pos: "n.", phonetic: "/ˈproʊfaɪl/", example: "Update your student profile." },
  "profit": { meaning: "이익, 수익; 이득을 얻다", pos: "n./v.", phonetic: "/ˈprɑːfɪt/", example: "Reinvest corporate profits in education." },
  "profound": { meaning: "심오한, 깊은, 엄청난", pos: "a.", phonetic: "/prəˈfaʊnd/", example: "Profound philosophical insights." },
  "prohibit": { meaning: "금지하다, 막다", pos: "v.", phonetic: "/prəˈhɪbɪt/", example: "Rules prohibit cheating on exams." },
  "project": { meaning: "프로젝트, 과제; 투사하다, 계획하다", pos: "n./v.", phonetic: "/ˈprɑːdʒekt/", example: "Complete the team research project." },
  "prominent": { meaning: "저명한, 두드러진, 탁월한", pos: "a.", phonetic: "/ˈprɑːmɪnənt/", example: "A prominent scholar in linguistics." },
  "promise": { meaning: "약속하다; 약속, 전망", pos: "v./n.", phonetic: "/ˈprɑːmɪs/", example: "Keep your promises faithfully." },
  "promote": { meaning: "증진하다, 홍보하다, 승진시키다", pos: "v.", phonetic: "/prəˈmoʊt/", example: "Promote healthy reading habits." },
  "prompt": { meaning: "신속한, 즉각적인; 자극하다", pos: "a./v.", phonetic: "/prɑːmpt/", example: "Provide a prompt response." },
  "prone": { meaning: "~하기 쉬운, 엎드린", pos: "a.", phonetic: "/proʊn/", example: "Tired students are prone to mistakes." },
  "pronounce": { meaning: "발음하다, 선언하다", pos: "v.", phonetic: "/prəˈnaʊns/", example: "Pronounce English words accurately." },
  "proper": { meaning: "적절한, 올바른, 고유의", pos: "a.", phonetic: "/ˈprɑːpər/", example: "Use proper grammar in academic essays." },
  "property": { meaning: "재산, 속성, 특성, 부동산", pos: "n.", phonetic: "/ˈprɑːpərti/", example: "Explore physical properties of matter." },
  "proportion": { meaning: "비율, 균형, 부분", pos: "n.", phonetic: "/prəˈpɔːrʃn/", example: "Keep all components in proper proportion." },
  "proposal": { meaning: "제안, 제의, 기획서", pos: "n.", phonetic: "/prəˈpoʊzl/", example: "Submit a research proposal." },
  "propose": { meaning: "제안하다, 계획하다", pos: "v.", phonetic: "/prəˈpoʊz/", example: "She proposed a new solution." },
  "prospect": { meaning: "전망, 가능성, 경치", pos: "n.", phonetic: "/ˈprɑːspekt/", example: "Bright future career prospects." },
  "prosperity": { meaning: "번영, 번성, 부유", pos: "n.", phonetic: "/prɑːˈsperəti/", example: "National economic prosperity." },
  "protect": { meaning: "보호하다, 지키다", pos: "v.", phonetic: "/prəˈtekt/", example: "Protect endangered animal species." },
  "protest": { meaning: "항의하다, 시위하다; 항의", pos: "v./n.", phonetic: "/ˈproʊtest/", example: "Citizens protest against injustice." },
  "protocol": { meaning: "규약, 의전, 협약", pos: "n.", phonetic: "/ˈproʊtəkɑːl/", example: "Follow strict laboratory safety protocols." },
  "proud": { meaning: "자랑스러운, 자부심 있는, 거만한", pos: "a.", phonetic: "/praʊd/", example: "Parents are proud of your accomplishments." },
  "prove": { meaning: "증명하다, 입증하다", pos: "v.", phonetic: "/pruːv/", example: "Prove your hypothesis with data." },
  "provide": { meaning: "제공하다, 공급하다", pos: "v.", phonetic: "/prəˈvaɪd/", example: "Schools provide rich learning materials." },
  "province": { meaning: "지방, 도, 분야", pos: "n.", phonetic: "/ˈprɑːvɪns/", example: "A peaceful rural province." },
  "provoke": { meaning: "유발하다, 자극하다, 화나게 하다", pos: "v.", phonetic: "/prəˈvoʊk/", example: "Thought-provoking questions." },
  "psychological": { meaning: "심리적인, 정신의", pos: "a.", phonetic: "/ˌsaɪkəˈlɑːdʒɪkl/", example: "The effects were psychological." },
  "psychology": { meaning: "심리학, 심리", pos: "n.", phonetic: "/saɪˈkɑːlədʒi/", example: "Study educational psychology." },
  "publish": { meaning: "출판하다, 발표하다", pos: "v.", phonetic: "/ˈpʌblɪʃ/", example: "Publish a high school vocabulary guide." },
  "punctual": { meaning: "시간을 엄수하는", pos: "a.", phonetic: "/ˈpʌŋktʃuəl/", example: "Be punctual for school every morning." },
  "punish": { meaning: "처벌하다, 벌주다", pos: "v.", phonetic: "/ˈpʌnɪʃ/", example: "Rules punish dishonesty." },
  "puppy": { meaning: "강아지", pos: "n.", phonetic: "/ˈpʌpi/", example: "An adorable little puppy wagging its tail." },
  "purchase": { meaning: "구매하다; 구매, 구입품", pos: "v./n.", phonetic: "/ˈpɜːrtʃəs/", example: "Purchase reference books." },
  "pure": { meaning: "순수한, 깨끗한", pos: "a.", phonetic: "/pjʊr/", example: "Drink pure mountain water." },
  "purpose": { meaning: "목적, 의도", pos: "n.", phonetic: "/ˈpɜːrpəs/", example: "Study with a clear sense of purpose." },
  "pursue": { meaning: "추구하다, 뒤쫓다", pos: "v.", phonetic: "/pərˈsuː/", example: "Pursue your academic dreams." },
  "quaint": { meaning: "예스러운, 독특하고 아기자기한", pos: "a.", phonetic: "/kweɪnt/", example: "A quaint coastal cottage." },
  "qualify": { meaning: "자격을 얻다, 예선을 통과하다", pos: "v.", phonetic: "/ˈkwɑːlɪfaɪ/", example: "Qualify for the national competition." },
  "quality": { meaning: "품질, 질, 우수성; 고급의", pos: "n./a.", phonetic: "/ˈkwɑːləti/", example: "High quality vocabulary learning." },
  "quantify": { meaning: "수량화하다, 측정하다", pos: "v.", phonetic: "/ˈkwɑːntɪfaɪ/", example: "Quantify your daily study time." },
  "quantity": { meaning: "양, 수량, 분량", pos: "n.", phonetic: "/ˈkwɑːntəti/", example: "A large quantity of vocabulary cards." },
  "quantum": { meaning: "양자, 획기적인 양", pos: "n.", phonetic: "/ˈkwɑːntəm/", example: "A quantum leap in language skills." },
  "quarantine": { meaning: "격리, 검역; 격리하다", pos: "n./v.", phonetic: "/ˈkwɔːrəntiːn/", example: "Quarantine protocols protect health." },
  "quarrel": { meaning: "다투다; 말다툼, 불화", pos: "v./n.", phonetic: "/ˈkwɔːrəl/", example: "Never quarrel over trivial matters." },
  "quarry": { meaning: "채석장, 사냥감; 채석하다", pos: "n./v.", phonetic: "/ˈkwɔːri/", example: "Marble extracted from the quarry." },
  "queen": { meaning: "여왕, 왕비", pos: "n.", phonetic: "/kwiːn/", example: "The royal queen greeted the citizens." },
  "query": { meaning: "질문, 검색어; 의문을 제기하다", pos: "n./v.", phonetic: "/ˈkwɪri/", example: "Type your query into the search engine." },
  "quest": { meaning: "탐구, 추구; 탐구하다", pos: "n./v.", phonetic: "/kwest/", example: "Your noble VocaQuest for 3,000 words!" },
  "question": { meaning: "질문, 의문, 문제; 질문하다", pos: "n./v.", phonetic: "/ˈkwestʃən/", example: "Never hesitate to ask clarifying questions." },
  "quick": { meaning: "빠른, 신속한; 빨리", pos: "a./ad.", phonetic: "/kwɪk/", example: "Give a quick and accurate response." },
  "quicken": { meaning: "빨라지다, 활기를 띠다", pos: "v.", phonetic: "/ˈkwɪkən/", example: "Daily practice quickens recall speed." },
  "quiet": { meaning: "조용한, 차분한; 침묵", pos: "a./n.", phonetic: "/ˈkwaɪət/", example: "Please keep quiet in the study hall." },
  "quietude": { meaning: "고요함, 평온", pos: "n.", phonetic: "/ˈkwaɪətuːd/", example: "Study in serene quietude." },
  "quiz": { meaning: "퀴즈, 간단한 시험; 묻다", pos: "n./v.", phonetic: "/kwɪz/", example: "Take a four-choice vocabulary quiz." },
  "quotation": { meaning: "인용, 견적", pos: "n.", phonetic: "/kwoʊˈteɪʃn/", example: "A famous inspirational quotation." },
  "quote": { meaning: "인용하다; 인용구", pos: "v./n.", phonetic: "/kwoʊt/", example: "Quote famous literature in your essay." },
  "rabbit": { meaning: "토끼", pos: "n.", phonetic: "/ˈræbɪt/", example: "Rabbits have long furry ears." },
  "radiant": { meaning: "빛나는, 환한", pos: "a.", phonetic: "/ˈreɪdiənt/", example: "A radiant smile of accomplishment." },
  "radiate": { meaning: "방출하다, 뿜어내다", pos: "v.", phonetic: "/ˈreɪdieɪt/", example: "Radiate confidence and joy." },
  "radical": { meaning: "근본적인, 급진적인", pos: "a.", phonetic: "/ˈrædɪkl/", example: "A radical positive transformation in habits." },
  "rain": { meaning: "비; 비가 오다", pos: "n./v.", phonetic: "/reɪn/", example: "Take an umbrella when it starts to rain." },
  "rainbow": { meaning: "무지개", pos: "n.", phonetic: "/ˈreɪnboʊ/", example: "A vivid seven-colored rainbow in the sky." },
  "rally": { meaning: "집회, 결집; 결집하다", pos: "n./v.", phonetic: "/ˈræli/", example: "Students rally together for victory." },
  "random": { meaning: "무작위의, 임의의", pos: "a.", phonetic: "/ˈrændəm/", example: "A random vocabulary test mode." },
  "range": { meaning: "범위, 다양성; 이르다", pos: "n./v.", phonetic: "/reɪndʒ/", example: "A wide range of study topics." },
  "rapid": { meaning: "빠른, 신속한", pos: "a.", phonetic: "/ˈræpɪd/", example: "Make rapid academic progress." },
  "rare": { meaning: "드문, 희귀한, 덜 익은", pos: "a.", phonetic: "/rer/", example: "A rare and precious opportunity." },
  "ratio": { meaning: "비율, 비", pos: "n.", phonetic: "/ˈreɪʃioʊ/", example: "The teacher-student ratio." },
  "rational": { meaning: "합리적인, 이성적인", pos: "a.", phonetic: "/ˈræʃnəl/", example: "Make calm and rational decisions." },
  "raw": { meaning: "날것의, 가공되지 않은, 원시적인", pos: "a.", phonetic: "/rɔː/", example: "Raw experimental data." },
  "react": { meaning: "반응하다, 대응하다", pos: "v.", phonetic: "/riˈækt/", example: "React positively to challenges." },
  "reaction": { meaning: "반응, 반작용", pos: "n.", phonetic: "/riˈækʃn/", example: "A chemical reaction occurred in the flask." },
  "read": { meaning: "읽다, 독서하다", pos: "v.", phonetic: "/riːd/", example: "Read thirty minutes before going to bed." },
  "readalltext": { meaning: "텍스트 전체 읽기 (파일 내용 추출)", pos: "n.", phonetic: "/riːd ɔːl tekst/", example: "ReadAllText reads entire file content." },
  "ready": { meaning: "준비된, 기꺼이 ~하는", pos: "a.", phonetic: "/ˈredi/", example: "Are you ready to learn English?" },
  "realistic": { meaning: "현실적인, 사실적인", pos: "a.", phonetic: "/ˌriːəˈlɪstɪk/", example: "Set realistic daily study goals." },
  "reality": { meaning: "현실, 실재", pos: "n.", phonetic: "/riˈæləti/", example: "Face reality with courage." },
  "realize": { meaning: "깨닫다, 실현하다", pos: "v.", phonetic: "/ˈriːəlaɪz/", example: "Realize your boundless potential." },
  "realm": { meaning: "영역, 왕국, 범위", pos: "n.", phonetic: "/relm/", example: "The vast realm of scientific inquiry." },
  "reasonable": { meaning: "합리적인, 타당한, 적당한", pos: "a.", phonetic: "/ˈriːznəbl/", example: "A reasonable and fair explanation." },
  "reassure": { meaning: "안심시키다", pos: "v.", phonetic: "/ˌriːəˈʃʊr/", example: "Teachers reassure nervous students." },
  "rebel": { meaning: "반항하다, 반란을 일으키다; 반역자", pos: "v./n.", phonetic: "/ˈrebl/", example: "Rebel against outdated conventions." },
  "reboot": { meaning: "재부팅하다, 재시작하다", pos: "v./n.", phonetic: "/ˌriːˈbuːt/", example: "Reboot your study enthusiasm." },
  "rebound": { meaning: "다시 튀다, 회복하다; 반등", pos: "v./n.", phonetic: "/rɪˈbaʊnd/", example: "Rebound quickly from setbacks." },
  "recall": { meaning: "기억해내다, 소환하다; 회상", pos: "v./n.", phonetic: "/rɪˈkɔːl/", example: "Recall vocabulary definitions effortlessly." },
  "recede": { meaning: "물러나다, 희미해지다, 멀어지다", pos: "v.", phonetic: "/rɪˈsiːd/", example: "Floodwaters gradually receded." },
  "receipt": { meaning: "영수증, 수령", pos: "n.", phonetic: "/rɪˈsiːt/", example: "Keep the purchase receipt." },
  "receive": { meaning: "받다, 받아들이다", pos: "v.", phonetic: "/rɪˈsiːv/", example: "Receive praise for consistent study." },
  "reception": { meaning: "환영회, 수신, 접수처", pos: "n.", phonetic: "/rɪˈsepʃn/", example: "Attend the school welcome reception." },
  "recession": { meaning: "경기 침체, 불황", pos: "n.", phonetic: "/rɪˈseʃn/", example: "Overcome economic recession." },
  "recipe": { meaning: "요리법, 비결", pos: "n.", phonetic: "/ˈresəpi/", example: "A proven recipe for academic success." },
  "reckless": { meaning: "무모한, 부주의한", pos: "a.", phonetic: "/ˈrekləs/", example: "Avoid reckless driving." },
  "reclaim": { meaning: "되찾다, 개간하다", pos: "v.", phonetic: "/rɪˈkleɪm/", example: "Reclaim lost study time with focus." },
  "recognize": { meaning: "알아보다, 인정하다", pos: "v.", phonetic: "/ˈrekəɡnaɪz/", example: "Recognize word roots and affixes." },
  "recommend": { meaning: "추천하다, 권장하다", pos: "v.", phonetic: "/ˌrekəˈmend/", example: "Teachers recommend daily flashcard review." },
  "reconcile": { meaning: "화해시키다, 조화시키다", pos: "v.", phonetic: "/ˈrekənsaɪl/", example: "Reconcile differing opinions peacefully." },
  "record": { meaning: "기록하다; 기록, 음반", pos: "v./n.", phonetic: "/ˈrekərd/", example: "Record your daily quiz scores." },
  "recover": { meaning: "회복하다, 되찾다", pos: "v.", phonetic: "/rɪˈkʌvər/", example: "Recover quickly from physical fatigue." },
  "recreate": { meaning: "재현하다, 기분 전환하다", pos: "v.", phonetic: "/ˌriːkriˈeɪt/", example: "Recreate historical dialogues in class." },
  "recruit": { meaning: "모집하다; 신입생, 신입사원", pos: "v./n.", phonetic: "/rɪˈkruːt/", example: "Recruit members for the English debate club." },
  "rectify": { meaning: "바로잡다, 시정하다", pos: "v.", phonetic: "/ˈrektɪfaɪ/", example: "Rectify spelling errors immediately." },
  "recycle": { meaning: "재활용하다", pos: "v.", phonetic: "/ˌriːˈsaɪkl/", example: "Recycle paper and plastic responsibly." },
  "red": { meaning: "빨간, 붉은; 빨간색", pos: "a./n.", phonetic: "/red/", example: "Ripe red apples on the tree." },
  "redeem": { meaning: "만회하다, 교환하다, 구원하다", pos: "v.", phonetic: "/rɪˈdiːm/", example: "Redeem quiz points for study badges." },
  "reduce": { meaning: "줄이다, 감소시키다", pos: "v.", phonetic: "/rɪˈduːs/", example: "Reduce exam stress through preparation." },
  "redundant": { meaning: "불필요한, 중복되는", pos: "a.", phonetic: "/rɪˈdʌndənt/", example: "Remove redundant words from essays." },
  "refer": { meaning: "참조하다, 언급하다, 가리키다", pos: "v.", phonetic: "/rɪˈfɜːr/", example: "Refer to the English-Korean dictionary." },
  "reference": { meaning: "참고, 참조, 추천서", pos: "n.", phonetic: "/ˈrefrəns/", example: "A reliable reference dictionary." },
  "refine": { meaning: "다듬다, 정제하다, 개선하다", pos: "v.", phonetic: "/rɪˈfaɪn/", example: "Refine your English writing style." },
  "reflect": { meaning: "반영하다, 반사하다, 심사숙고하다", pos: "v.", phonetic: "/rɪˈflekt/", example: "Reflect on today's study progress." },
  "reform": { meaning: "개혁하다, 개선하다; 개혁", pos: "v./n.", phonetic: "/rɪˈfɔːrm/", example: "Implement positive educational reform." },
  "refrain": { meaning: "삼가다, 자제하다; 후렴", pos: "v./n.", phonetic: "/rɪˈfreɪn/", example: "Refrain from distracting classmates." },
  "refresh": { meaning: "상쾌하게 하다, 새로고침하다", pos: "v.", phonetic: "/rɪˈfreʃ/", example: "Refresh the web page." },
  "refuge": { meaning: "피난처, 은신처", pos: "n.", phonetic: "/ˈrefjuːdʒ/", example: "Find refuge in quiet libraries." },
  "refugee": { meaning: "난민, 망명자", pos: "n.", phonetic: "/ˌrefjuˈdʒiː/", example: "Provide humanitarian aid to refugees." },
  "refund": { meaning: "환불하다; 환불", pos: "v./n.", phonetic: "/ˈriːfʌnd/", example: "A full fee refund guarantee." },
  "refuse": { meaning: "거절하다, 거부하다", pos: "v.", phonetic: "/rɪˈfjuːz/", example: "Refuse to give up on your goals." },
  "regain": { meaning: "되찾다, 회복하다", pos: "v.", phonetic: "/rɪˈɡeɪn/", example: "Regain concentration after a short break." },
  "regard": { meaning: "여기다, 간주하다; 관심, 존경", pos: "v./n.", phonetic: "/rɪˈɡɑːrd/", example: "Regard mistakes as learning opportunities." },
  "regenerate": { meaning: "재생하다, 재건하다", pos: "v.", phonetic: "/rɪˈdʒenəreɪt/", example: "Sleep regenerates brain neurons." },
  "regime": { meaning: "정권, 체제, 제도", pos: "n.", phonetic: "/reɪˈʒiːm/", example: "A democratic political regime." },
  "region": { meaning: "지역, 지방, 영역", pos: "n.", phonetic: "/ˈriːdʒən/", example: "Explore local cultural regions." },
  "register": { meaning: "등록하다; 명부", pos: "v./n.", phonetic: "/ˈredʒɪstər/", example: "Register for the vocabulary tournament." },
  "regret": { meaning: "후회하다; 후회, 유감", pos: "v./n.", phonetic: "/rɪˈɡret/", example: "Study diligently so you have no regrets." },
  "regular": { meaning: "규칙적인, 정기적인, 보통의", pos: "a.", phonetic: "/ˈreɡjələr/", example: "Maintain regular daily study habits." },
  "regulate": { meaning: "규제하다, 조절하다", pos: "v.", phonetic: "/ˈreɡjuleɪt/", example: "Regulate your daily sleep schedule." },
  "reinforce": { meaning: "강화하다, 보강하다", pos: "v.", phonetic: "/ˌriːɪnˈfɔːrs/", example: "Quizzes reinforce long-term memory." },
  "reiterate": { meaning: "반복하여 말하다, 되풀이하다", pos: "v.", phonetic: "/riˈɪtəreɪt/", example: "Reiterate core grammar concepts." },
  "reject": { meaning: "거절하다, 거부하다, 퇴짜놓다", pos: "v.", phonetic: "/rɪˈdʒekt/", example: "Reject negative and harmful thoughts." },
  "rejoice": { meaning: "크게 기뻐하다", pos: "v.", phonetic: "/rɪˈdʒɔɪs/", example: "Rejoice in reaching 3,000 words!" },
  "rejuvenate": { meaning: "다시 젊어지게 하다, 활기를 되찾다", pos: "v.", phonetic: "/rɪˈdʒuːvəneɪt/", example: "Rest rejuvenates tired minds." },
  "relate": { meaning: "관련시키다, 이야기하다", pos: "v.", phonetic: "/rɪˈleɪt/", example: "Relate new words to familiar concepts." },
  "relative": { meaning: "상대적인; 친척", pos: "a./n.", phonetic: "/ˈrelətɪv/", example: "Everything in physics is relative." },
  "relax": { meaning: "휴식을 취하다, 긴장을 풀다", pos: "v.", phonetic: "/rɪˈlæks/", example: "Relax with soothing music after study." },
  "release": { meaning: "공개하다, 석방하다; 방출, 출시", pos: "v./n.", phonetic: "/rɪˈliːs/", example: "Release the new vocabulary update." },
  "relevant": { meaning: "관련된, 적절한", pos: "a.", phonetic: "/ˈreləvənt/", example: "Include relevant English examples." },
  "reliable": { meaning: "신뢰할 수 있는, 믿을 만한", pos: "a.", phonetic: "/rɪˈlaɪəbl/", example: "A reliable offline built-in dictionary." },
  "reliance": { meaning: "의존, 신뢰", pos: "n.", phonetic: "/rɪˈlaɪəns/", example: "Build self-reliance in learning." },
  "relief": { meaning: "안도, 구호, 안심", pos: "n.", phonetic: "/rɪˈliːf/", example: "Breathe a sigh of happy relief." },
  "relish": { meaning: "즐기다, 음미하다; 즐거움", pos: "v./n.", phonetic: "/ˈrelɪʃ/", example: "Relish the joy of acquiring new words." },
  "relocate": { meaning: "이전하다, 재배치하다", pos: "v.", phonetic: "/ˌriːˈloʊkeɪt/", example: "Relocate study desks to a quiet corner." },
  "reluctant": { meaning: "꺼리는, 주저하는", pos: "a.", phonetic: "/rɪˈlʌktənt/", example: "Reluctant to speak in public." },
  "rely": { meaning: "의존하다, 믿다", pos: "v.", phonetic: "/rɪˈlaɪ/", example: "Rely on systematic spaced repetition." },
  "remain": { meaning: "남다, 여전히 ~이다", pos: "v.", phonetic: "/meɪn/", example: "Remain focused on your academic goals." },
  "remark": { meaning: "언급하다; 발언, 주목", pos: "v./n.", phonetic: "/rɪˈmɑːrk/", example: "Inspiring opening remarks from the teacher." },
  "remarkable": { meaning: "주목할 만한, 뛰어난, 놀라운", pos: "a.", phonetic: "/rɪˈmɑːrkəbl/", example: "Achieved remarkable English progress." },
  "remedy": { meaning: "치료법, 해결책; 바로잡다", pos: "n./v.", phonetic: "/ˈremədi/", example: "Study is the best remedy for ignorance." },
  "remember": { meaning: "기억하다, 명심하다", pos: "v.", phonetic: "/rɪˈmembər/", example: "Remember to review flashcards before bed." },
  "remind": { meaning: "상기시키다, 일깨우다", pos: "v.", phonetic: "/rɪˈmaɪnd/", example: "Remind yourself of your long-term dreams." },
  "remote": { meaning: "외딴, 먼, 원격의", pos: "a.", phonetic: "/rɪˈmoʊt/", example: "Remote online education." },
  "remove": { meaning: "제거하다, 없애다, 옮기다", pos: "v.", phonetic: "/rɪˈmuːv/", example: "Remove wrong answers from the notebook." },
  "render": { meaning: "만들다, 제공하다, 표현하다", pos: "v.", phonetic: "/ˈrendər/", example: "Render fast and beautiful UI cards." },
  "renew": { meaning: "갱신하다, 재개하다", pos: "v.", phonetic: "/rɪˈnuː/", example: "Renew your passion for English." },
  "renovate": { meaning: "개조하다, 보수하다", pos: "v.", phonetic: "/ˈrenəveɪt/", example: "Renovate the campus library." },
  "renowned": { meaning: "유명한, 명성 있는", pos: "a.", phonetic: "/rɪˈnaʊnd/", example: "A world-renowned linguistic scholar." },
  "repair": { meaning: "수리하다, 바로잡다; 수리", pos: "v./n.", phonetic: "/rɪˈper/", example: "Repair misunderstandings through talk." },
  "repeat": { meaning: "반복하다, 되풀이하다", pos: "v.", phonetic: "/rɪˈpiːt/", example: "Repeat words aloud for better pronunciation." },
  "repel": { meaning: "물리치다, 격퇴하다", pos: "v.", phonetic: "/rɪˈpel/", example: "Repel negative and pessimistic thoughts." },
  "replace": { meaning: "대체하다, 교체하다", pos: "v.", phonetic: "/rɪˈpleɪs/", example: "Replace bad habits with daily study." },
  "replenish": { meaning: "보충하다, 채우다", pos: "v.", phonetic: "/rɪˈplenɪʃ/", example: "Replenish energy with healthy snacks." },
  "replicate": { meaning: "복제하다, 모사하다", pos: "v.", phonetic: "/ˈreplɪkeɪt/", example: "Replicate successful study habits." },
  "represent": { meaning: "대표하다, 나타내다", pos: "v.", phonetic: "/ˌreprɪˈzent/", example: "Represent your school with pride." },
  "reproduce": { meaning: "재현하다, 번식하다", pos: "v.", phonetic: "/ˌriːprəˈduːs/", example: "Reproduce native English pronunciation." },
  "reputation": { meaning: "명성, 평판", pos: "n.", phonetic: "/ˌrepjuˈteɪʃn/", example: "A school renowned for academic excellence." },
  "request": { meaning: "요청하다, 부탁하다; 요청", pos: "v./n.", phonetic: "/rɪˈkwest/", example: "Submit a special feature request." },
  "require": { meaning: "요구하다, 필요로 하다", pos: "v.", phonetic: "/rɪˈkwaɪər/", example: "Mastery requires continuous devotion." },
  "rescue": { meaning: "구조하다; 구조, 구출", pos: "v./n.", phonetic: "/ˈreskjuː/", example: "Rescue animals in danger." },
  "research": { meaning: "연구, 조사; 연구하다", pos: "n./v.", phonetic: "/ˈriːsɜːrtʃ/", example: "Conduct in-depth scientific research." },
  "resemble": { meaning: "닮다, 유사하다", pos: "v.", phonetic: "/rɪˈzembl/", example: "Resemble your diligent parents." },
  "reserve": { meaning: "예약하다, 비축하다; 비축물", pos: "v./n.", phonetic: "/rɪˈzɜːrv/", example: "Reserve an hour each evening for review." },
  "reservoir": { meaning: "저수지, 저장소", pos: "n.", phonetic: "/ˈrezərvwɑːr/", example: "A reservoir of 3,000 vocabulary words." },
  "reside": { meaning: "거주하다, 살다", pos: "v.", phonetic: "/rɪˈzaɪd/", example: "She resides in Seoul." },
  "resident": { meaning: "거주자, 주민; 거주하는", pos: "n./a.", phonetic: "/ˈrezɪdənt/", example: "Local town residents." },
  "resign": { meaning: "사임하다, 사직하다, 단념하다", pos: "v.", phonetic: "/rɪˈzaɪn/", example: "Resign from the student council." },
  "resilient": { meaning: "회복력 있는, 탄력 있는", pos: "a.", phonetic: "/rɪˈzɪliənt/", example: "Resilient learners overcome all tests." },
  "resist": { meaning: "저항하다, 참다, 견디다", pos: "v.", phonetic: "/rɪˈzɪst/", example: "Resist the urge to procrastinate." },
  "resolute": { meaning: "단호한, 결연한", pos: "a.", phonetic: "/ˈrezəluːt/", example: "A resolute commitment to top grades." },
  "resolution": { meaning: "결의, 결심, 해결, 해상도", pos: "n.", phonetic: "/ˌrezəˈluːʃn/", example: "Make a firm New Year's resolution." },
  "resolve": { meaning: "해결하다, 결심하다; 결심", pos: "v./n.", phonetic: "/rɪˈzɑːlv/", example: "Resolve to master English step by step." },
  "resonance": { meaning: "공명, 울림", pos: "n.", phonetic: "/ˈrezənəns/", example: "Words that carry emotional resonance." },
  "resort": { meaning: "의지하다; 휴양지", pos: "v./n.", phonetic: "/rɪˈzɔːrt/", example: "Never resort to cheating." },
  "resource": { meaning: "자원, 재원, 수단", pos: "n.", phonetic: "/ˈriːsɔːrs/", example: "Use rich online educational resources." },
  "respect": { meaning: "존경하다; 존경, 측면", pos: "v./n.", phonetic: "/rɪˈspekt/", example: "Respect teachers, peers, and parents." },
  "respond": { meaning: "응답하다, 반응하다", pos: "v.", phonetic: "/rɪˈspɑːnd/", example: "Respond promptly to quiz prompts." },
  "response": { meaning: "응답, 반응, 대답", pos: "n.", phonetic: "/rɪˈspɑːns/", example: "Immediate feedback response." },
  "responsible": { meaning: "책임이 있는, 신뢰할 수 있는", pos: "a.", phonetic: "/rɪˈspɑːnsəbl/", example: "Be responsible for your own education." },
  "rest": { meaning: "쉬다, 휴식하다; 나머지, 휴식", pos: "v./n.", phonetic: "/rest/", example: "Take a five-minute rest after studying." },
  "restaurant": { meaning: "식당, 레스토랑", pos: "n.", phonetic: "/ˈrestrɑːnt/", example: "Enjoy dinner at the Italian restaurant." },
  "restore": { meaning: "복원하다, 회복시키다", pos: "v.", phonetic: "/rɪˈstɔːr/", example: "Restore your energy with sound sleep." },
  "restrict": { meaning: "제한하다, 한정하다", pos: "v.", phonetic: "/rɪˈstrɪkt/", example: "Restrict smartphone screen time." },
  "result": { meaning: "결과, 결실; 생기다, 귀결되다", pos: "n./v.", phonetic: "/rɪˈzʌlt/", example: "Hard work yields rewarding results." },
  "resume": { meaning: "재개하다; 이력서", pos: "v./n.", phonetic: "/rɪˈzuːm/", example: "Resume study right after a break." },
  "retain": { meaning: "유지하다, 보유하다, 기억하다", pos: "v.", phonetic: "/rɪˈteɪn/", example: "Retain vocabulary through daily flashcards." },
  "retire": { meaning: "은퇴하다, 퇴직하다", pos: "v.", phonetic: "/rɪˈtaɪər/", example: "Retire after forty years of teaching." },
  "retreat": { meaning: "후퇴하다, 물러나다; 수련회", pos: "v./n.", phonetic: "/rɪˈtriːt/", example: "Never retreat in the face of difficulty." },
  "retrieve": { meaning: "되찾아오다, 검색하다", pos: "v.", phonetic: "/rɪˈtriːv/", example: "Retrieve vocabulary definitions instantly." },
  "reunion": { meaning: "동창회, 재회", pos: "n.", phonetic: "/ˌriːˈjuːniən/", example: "Attend the joyous school reunion." },
  "reveal": { meaning: "밝히다, 드러내다", pos: "v.", phonetic: "/rɪˈviːl/", example: "Reveal the correct quiz answer." },
  "revenge": { meaning: "복수; 복수하다", pos: "n./v.", phonetic: "/rɪˈvendʒ/", example: "Forgiveness is wiser than revenge." },
  "revenue": { meaning: "수익, 세입", pos: "n.", phonetic: "/ˈrevənjuː/", example: "Tax revenue funds modern public schools." },
  "reverse": { meaning: "뒤바꾸다; 반대의; 역", pos: "v./a./n.", phonetic: "/rɪˈvɜːrs/", example: "Reverse bad learning habits." },
  "review": { meaning: "복습하다, 검토하다; 복습, 서평", pos: "v./n.", phonetic: "/rɪˈvjuː/", example: "Review thirty words every evening." },
  "revise": { meaning: "수정하다, 개정하다, 복습하다", pos: "v.", phonetic: "/rɪˈvaɪz/", example: "Revise essay drafts for perfect flow." },
  "revive": { meaning: "되살리다, 부활하다", pos: "v.", phonetic: "/rɪˈvaɪv/", example: "Revive enthusiasm with fun quizzes." },
  "revoke": { meaning: "폐지하다, 취소하다", pos: "v.", phonetic: "/rɪˈvoʊk/", example: "Revoke outdated restrictive rules." },
  "revolution": { meaning: "혁명, 대변혁, 공전", pos: "n.", phonetic: "/ˌrevəˈluːʃn/", example: "The digital educational revolution." },
  "reward": { meaning: "보상하다; 보상, 현상금", pos: "v./n.", phonetic: "/rɪˈwɔːrd/", example: "Reward yourself after study sessions." },
  "rhythm": { meaning: "리듬, 규칙적인 흐름", pos: "n.", phonetic: "/ˈrɪðəm/", example: "Establish a daily circadian study rhythm." },
  "rhythmic": { meaning: "리듬감 있는, 율동적인", pos: "a.", phonetic: "/ˈrɪðmɪk/", example: "Chant words with rhythmic beats." },
  "ribbon": { meaning: "리본, 띠", pos: "n.", phonetic: "/ˈrɪbən/", example: "Tie the gift with a blue ribbon." },
  "rice": { meaning: "쌀, 밥, 벼", pos: "n.", phonetic: "/raɪs/", example: "Eat steamed white rice with kimchi." },
  "rich": { meaning: "부유한, 풍부한, 기름진", pos: "a.", phonetic: "/rɪtʃ/", example: "Books make your mind rich with wisdom." },
  "ride": { meaning: "타다, 승차하다; 승차, 놀이기구", pos: "v./n.", phonetic: "/raɪd/", example: "Ride a bicycle along the river path." },
  "ridiculous": { meaning: "말도 안 되는, 터무니없는", pos: "a.", phonetic: "/rɪˈdɪkjələs/", example: "A ridiculous and funny mistake." },
  "rigid": { meaning: "엄격한, 완고한, 굳은", pos: "a.", phonetic: "/ˈrɪdʒɪd/", example: "Avoid rigid and closed-minded thinking." },
  "ring": { meaning: "반지, 고리, 종소리; 울리다", pos: "n./v.", phonetic: "/rɪŋ/", example: "The phone rings loudly." },
  "risk": { meaning: "위험, 모험; 위험을 무릅쓰다", pos: "n./v.", phonetic: "/rɪsk/", example: "Take calculated academic risks." },
  "rival": { meaning: "경쟁자, 라이벌; 경쟁하다", pos: "n./v.", phonetic: "/ˈraɪvl/", example: "Friendly competition with your study rival." },
  "river": { meaning: "강, 하천", pos: "n.", phonetic: "/ˈrɪvər/", example: "The Han River flows through Seoul." },
  "road": { meaning: "길, 도로, 경로", pos: "n.", phonetic: "/roʊd/", example: "Walk safely along the road." },
  "robust": { meaning: "강건한, 튼튼한, 탄탄한", pos: "a.", phonetic: "/roʊˈbʌst/", example: "Build a robust 3,000 word vocabulary." },
  "role": { meaning: "역할, 임무, 배역", pos: "n.", phonetic: "/roʊl/", example: "Play an active leadership role." },
  "room": { meaning: "방, 공간, 여지", pos: "n.", phonetic: "/ruːm/", example: "Keep your study room neat and clean." },
  "rope": { meaning: "밧줄, 로프, 줄", pos: "n.", phonetic: "/roʊp/", example: "Jump rope for ten minutes every day." },
  "rose": { meaning: "장미", pos: "n.", phonetic: "/roʊz/", example: "Red roses bloom in June." },
  "rotate": { meaning: "회전하다, 교대하다", pos: "v.", phonetic: "/ˈroʊteɪt/", example: "Earth rotates once every twenty-four hours." },
  "rough": { meaning: "거친, 대략의, 험한", pos: "a.", phonetic: "/rʌf/", example: "Draft a rough outline first." },
  "routine": { meaning: "일상, 루틴; 정례적인", pos: "n./a.", phonetic: "/ruːˈtiːn/", example: "Establish a productive morning study routine." },
  "row": { meaning: "행, 줄, 열; 노를 젓다", pos: "n./v.", phonetic: "/roʊ/", example: "Sit in the front row of the classroom." },
  "royal": { meaning: "왕실의, 국왕의, 성대한", pos: "a.", phonetic: "/ˈrɔɪəl/", example: "The history of the royal dynasty." },
  "royalty": { meaning: "왕족, 저작권료", pos: "n.", phonetic: "/ˈrɔɪəlti/", example: "Royal kings and queens in history." },
  "ruin": { meaning: "망치다, 파멸시키다; 폐허", pos: "v./n.", phonetic: "/ˈruːɪn/", example: "Don't let procrastination ruin your goals." },
  "rule": { meaning: "규칙, 원칙; 지배하다", pos: "n./v.", phonetic: "/ruːl/", example: "Follow basic classroom rules." },
  "run": { meaning: "달리다, 뛰다, 운영하다", pos: "v.", phonetic: "/rʌn/", example: "Run in the park every morning." },
  "rural": { meaning: "시골의, 농촌의", pos: "a.", phonetic: "/ˈrʊrəl/", example: "Peaceful rural school communities." },
  "sacred": { meaning: "성스러운, 신성한", pos: "a.", phonetic: "/ˈseɪkrɪd/", example: "Education is a sacred responsibility." },
  "sacrifice": { meaning: "희생하다; 희생, 제물", pos: "v./n.", phonetic: "/ˈsækrɪfaɪs/", example: "Parents sacrifice for children's future." },
  "sad": { meaning: "슬픈, 가련한, 애석한", pos: "a.", phonetic: "/sæd/", example: "Comfort your sad friend." },
  "safeguard": { meaning: "보호하다; 보호 장치", pos: "v./n.", phonetic: "/ˈseɪfɡɑːrd/", example: "Safeguard personal student data." },
  "safety": { meaning: "안전, 안전성", pos: "n.", phonetic: "/ˈseɪfti/", example: "Prioritize school safety." },
  "sagacity": { meaning: "현명함, 총명", pos: "n.", phonetic: "/səˈɡæsəti/", example: "Grandparents give advice with sagacity." },
  "sailor": { meaning: "선원, 항해사", pos: "n.", phonetic: "/ˈseɪlər/", example: "The brave sailor steered the ship." },
  "salad": { meaning: "샐러드", pos: "n.", phonetic: "/ˈsæləd/", example: "Eat fresh green vegetable salad." },
  "salary": { meaning: "급여, 월급, 봉급", pos: "n.", phonetic: "/ˈsæləri/", example: "Earn a respectable monthly salary." },
  "salt": { meaning: "소금, 염분", pos: "n.", phonetic: "/sɔːlt/", example: "Add a pinch of salt to the soup." },
  "salute": { meaning: "경례하다; 경례, 인사", pos: "v./n.", phonetic: "/səˈluːt/", example: "Salute heroes who serve society." },
  "sample": { meaning: "표본, 샘플; 시식하다", pos: "n./v.", phonetic: "/ˈsæmpl/", example: "A representative sample of words." },
  "sanction": { meaning: "제재, 허가; 제재를 가하다", pos: "n./v.", phonetic: "/ˈsæŋkʃn/", example: "Economic sanctions against violators." },
  "sanctuary": { meaning: "안식처, 보호구역", pos: "n.", phonetic: "/ˈsæŋktʃueri/", example: "A peaceful wildlife nature sanctuary." },
  "sand": { meaning: "모래, 모래사장", pos: "n.", phonetic: "/sænd/", example: "Walk barefoot on the warm beach sand." },
  "sandwich": { meaning: "샌드위치", pos: "n.", phonetic: "/ˈsænwɪtʃ/", example: "Pack a delicious ham and cheese sandwich." },
  "satellite": { meaning: "위성, 인공위성", pos: "n.", phonetic: "/ˈsætəlaɪt/", example: "Satellites transmit global communication." },
  "satisfaction": { meaning: "만족, 만족감", pos: "n.", phonetic: "/ˌsætɪsˈfækʃn/", example: "Feel deep satisfaction after mastering 3,000 words!" },
  "satisfy": { meaning: "만족시키다, 충족하다", pos: "v.", phonetic: "/ˈsætɪsfaɪ/", example: "Satisfy all graduation criteria." },
  "scale": { meaning: "규모, 척도, 음계; 오르다", pos: "n./v.", phonetic: "/skeɪl/", example: "A large-scale vocabulary learning system." },
  "scandal": { meaning: "추문, 스캔들, 수치", pos: "n.", phonetic: "/ˈskændl/", example: "Avoid unethical scandals." },
  "scarce": { meaning: "부족한, 희귀한", pos: "a.", phonetic: "/skers/", example: "Clean water is scarce in droughts." },
  "scare": { meaning: "겁주다, 놀라게 하다; 공포", pos: "v./n.", phonetic: "/sker/", example: "Don't be scared of long reading passages." },
  "scatter": { meaning: "흩뿌리다, 흩어지다", pos: "v.", phonetic: "/ˈskætər/", example: "Scatter seeds in the garden." },
  "scenario": { meaning: "시나리오, 각본, 상황", pos: "n.", phonetic: "/səˈnærioʊ/", example: "Plan for every possible exam scenario." },
  "scenery": { meaning: "경치, 풍경, 무대장치", pos: "n.", phonetic: "/ˈsiːnəri/", example: "Admire breathtaking mountain scenery." },
  "schedule": { meaning: "일정, 시간표; 계획하다", pos: "n./v.", phonetic: "/ˈskedʒuːl/", example: "Stick to your daily study schedule." },
  "scheme": { meaning: "계획, 책략, 제도; 꾀하다", pos: "n./v.", phonetic: "/skiːm/", example: "A government scholarship scheme." },
  "scholar": { meaning: "학자, 장학생", pos: "n.", phonetic: "/ˈskɑːlər/", example: "Devoted scholars discover new knowledge." },
  "scholarship": { meaning: "장학금, 학문", pos: "n.", phonetic: "/ˈskɑːlərʃɪp/", example: "Win a university academic scholarship." },
  "school": { meaning: "학교, 학파, 수업", pos: "n.", phonetic: "/skuːl/", example: "Go to school with a smile." },
  "science": { meaning: "과학, 학문", pos: "n.", phonetic: "/ˈsaɪəns/", example: "Study exciting natural science." },
  "scissors": { meaning: "가위", pos: "n.", phonetic: "/ˈsɪzərz/", example: "Cut paper neatly with scissors." },
  "scope": { meaning: "범위, 시야; 살피다", pos: "n./v.", phonetic: "/skoʊp/", example: "Expand the scope of your vocabulary." },
  "score": { meaning: "점수, 득점, 악보; 득점하다", pos: "n./v.", phonetic: "/skɔːr/", example: "Achieve a perfect score on the quiz." },
  "screen": { meaning: "화면, 스크린, 차폐막; 가리다", pos: "n./v.", phonetic: "/skriːn/", example: "Look away from the screen to rest your eyes." },
  "script": { meaning: "대본, 문자; 대본을 쓰다", pos: "n./v.", phonetic: "/skrɪpt/", example: "Read the dramatic English dialogue script." },
  "sculpture": { meaning: "조각, 조각품", pos: "n.", phonetic: "/ˈskʌlptʃər/", example: "Admire ancient marble sculptures." },
  "sea": { meaning: "바다, 해양", pos: "n.", phonetic: "/siː/", example: "Sail across the vast blue sea." },
  "search": { meaning: "검색, 탐색, 수색; 찾다", pos: "n./v.", phonetic: "/sɜːrtʃ/", example: "Search for synonyms in the dictionary." },
  "season": { meaning: "계절, 시기; 양념하다", pos: "n./v.", phonetic: "/ˈsiːzn/", example: "Spring is my favorite season." },
  "seat": { meaning: "좌석, 자리; 앉히다", pos: "n./v.", phonetic: "/siːt/", example: "Take a seat near the window." },
  "sector": { meaning: "부문, 분야, 구역", pos: "n.", phonetic: "/ˈsektər/", example: "The public and private education sectors." },
  "secure": { meaning: "안전한, 확고한; 확보하다", pos: "a./v.", phonetic: "/sɪˈkjʊr/", example: "Secure a top grade on the final exam." },
  "security": { meaning: "보안, 안전, 안도감", pos: "n.", phonetic: "/səˈkjʊrəti/", example: "Maintain digital safety and security." },
  "see": { meaning: "보다, 만나다, 알다", pos: "v.", phonetic: "/siː/", example: "See you again tomorrow!" },
  "seek": { meaning: "찾다, 추구하다", pos: "v.", phonetic: "/siːk/", example: "Seek knowledge and wisdom." },
  "segment": { meaning: "부분, 조각, 구획; 나누다", pos: "n./v.", phonetic: "/ˈseɡmənt/", example: "A ten-word study segment." },
  "seize": { meaning: "붙잡다, 장악하다, 포착하다", pos: "v.", phonetic: "/siːz/", example: "Seize the day and study hard." },
  "seldom": { meaning: "좀처럼 ~않는, 드물게", pos: "ad.", phonetic: "/ˈseldəm/", example: "He seldom skips his daily review." },
  "select": { meaning: "선택하다, 선발하다; 엄선된", pos: "v./a.", phonetic: "/sɪˈlekt/", example: "Select the most accurate English translation." },
  "selfish": { meaning: "이기적인", pos: "a.", phonetic: "/ˈselfɪʃ/", example: "Avoid selfish behavior in team tasks." },
  "sell": { meaning: "팔다, 판매하다", pos: "v.", phonetic: "/sel/", example: "The bookstore sells English textbooks." },
  "seminar": { meaning: "세미나, 토론회", pos: "n.", phonetic: "/ˈsemɪnɑːr/", example: "Attend the university English seminar." },
  "send": { meaning: "보내다, 발송하다", pos: "v.", phonetic: "/send/", example: "Send a polite email to your teacher." },
  "sensation": { meaning: "감각, 느낌, 센세이션", pos: "n.", phonetic: "/senˈseɪʃn/", example: "The app caused a learning sensation!" },
  "sensible": { meaning: "분별 있는, 합리적인", pos: "a.", phonetic: "/ˈsensəbl/", example: "Make sensible study choices." },
  "sensitive": { meaning: "민감한, 감수성이 풍부한", pos: "a.", phonetic: "/ˈsensətɪv/", example: "Be sensitive to friends' feelings." },
  "sentence": { meaning: "문장, 판결; 선고하다", pos: "n./v.", phonetic: "/ˈsentəns/", example: "Practice reading full English sentences." },
  "separate": { meaning: "분리하다, 떼어놓다; 개별적인", pos: "v./a.", phonetic: "/ˈsepəreɪt/", example: "Separate words into mastered and reviewing." },
  "sequence": { meaning: "순서, 연속; 배열하다", pos: "n./v.", phonetic: "/ˈsiːkwəns/", example: "Follow the logical learning sequence." },
  "serene": { meaning: "고요한, 평온한", pos: "a.", phonetic: "/səˈriːn/", example: "A serene and peaceful study space." },
  "series": { meaning: "연속, 시리즈, 연쇄", pos: "n.", phonetic: "/ˈsɪriːz/", example: "A series of helpful vocabulary quizzes." },
  "server": { meaning: "서버, 제공자, 봉사자", pos: "n.", phonetic: "/ˈsɜːrvər/", example: "The server handles user requests." },
  "session": { meaning: "시간, 기간, 회기", pos: "n.", phonetic: "/ˈseʃn/", example: "Complete a 10-question quiz session." },
  "settle": { meaning: "정착하다, 해결하다, 가라앉다", pos: "v.", phonetic: "/ˈsetl/", example: "Settle disputes peacefully." },
  "severe": { meaning: "심각한, 엄격한, 극심한", pos: "a.", phonetic: "/sɪˈvɪr/", example: "Overcome severe test anxiety." },
  "shallow": { meaning: "얕은, 피상적인", pos: "a.", phonetic: "/ˈʃæloʊ/", example: "Shallow understanding fades quickly." },
  "sharp": { meaning: "날카로운, 예리한, 급격한", pos: "a.", phonetic: "/ʃɑːrp/", example: "Use a sharp pencil for handwriting." },
  "shelter": { meaning: "피난처, 쉼터; 보호하다", pos: "n./v.", phonetic: "/ˈʃeltər/", example: "Seek shelter from the heavy rain." },
  "shield": { meaning: "방패, 보호물; 보호하다", pos: "n./v.", phonetic: "/ʃiːld/", example: "Shield eyes from strong sunlight." },
  "shift": { meaning: "이동하다, 바꾸다; 변화, 교대", pos: "v./n.", phonetic: "/ʃɪft/", example: "Shift your focus to vocabulary mastery." },
  "shine": { meaning: "빛나다, 반짝이다; 광택", pos: "v./n.", phonetic: "/ʃaɪn/", example: "Stars shine in the clear night sky." },
  "ship": { meaning: "배, 선박; 수송하다", pos: "n./v.", phonetic: "/ʃɪp/", example: "A large passenger ship in the harbor." },
  "shirt": { meaning: "셔츠, 윗옷", pos: "n.", phonetic: "/ʃɜːrt/", example: "Iron your clean white shirt." },
  "shoe": { meaning: "신발, 구두", pos: "n.", phonetic: "/ʃuː/", example: "Tie your shoelaces tightly." },
  "shop": { meaning: "가게, 상점; 쇼핑하다", pos: "n./v.", phonetic: "/ʃɑːp/", example: "Buy stationery at the school shop." },
  "short": { meaning: "짧은, 키가 작은, 부족한", pos: "a.", phonetic: "/ʃɔːrt/", example: "Take a short refreshing break." },
  "shortage": { meaning: "부족, 결핍", pos: "n.", phonetic: "/ˈʃɔːrtɪdʒ/", example: "Water shortages during drought." },
  "shoulder": { meaning: "어깨; 짊어지다", pos: "n./v.", phonetic: "/ˈʃoʊldər/", example: "Carry your school bag over your shoulder." },
  "shout": { meaning: "소리치다, 외치다; 함성", pos: "v./n.", phonetic: "/ʃaʊt/", example: "Cheer and shout for your team." },
  "show": { meaning: "보여주다; 쇼, 공연", pos: "v./n.", phonetic: "/ʃoʊ/", example: "Show your homework to the teacher." },
  "shrink": { meaning: "줄어들다, 오그라들다, 움츠러들다", pos: "v.", phonetic: "/ʃrɪŋk/", example: "Wool sweaters shrink in hot water." },
  "sibling": { meaning: "형제자매, 동기", pos: "n.", phonetic: "/ˈsɪblɪŋ/", example: "Help siblings with their homework." },
  "sick": { meaning: "아픈, 병든, 메스꺼운", pos: "a.", phonetic: "/sɪk/", example: "Rest at home when you feel sick." },
  "side": { meaning: "옆, 측면, 편; 편들다", pos: "n./v.", phonetic: "/saɪd/", example: "Stand by my side." },
  "signal": { meaning: "신호; 신호를 보내다", pos: "n./v.", phonetic: "/ˈsɪɡnəl/", example: "A green signal to begin the quiz." },
  "signature": { meaning: "서명, 특징", pos: "n.", phonetic: "/ˈsɪɡnətʃər/", example: "Sign your name with a neat signature." },
  "significant": { meaning: "중요한, 상당한, 의미 있는", pos: "a.", phonetic: "/sɪɡˈnɪfɪkənt/", example: "Make significant academic progress." },
  "similar": { meaning: "유사한, 비슷한", pos: "a.", phonetic: "/ˈsɪmɪlər/", example: "The two cultures are similar." },
  "simple": { meaning: "단순한, 간단한, 소박한", pos: "a.", phonetic: "/ˈsɪmpl/", example: "Simple daily habits bring great triumphs." },
  "simulate": { meaning: "시뮬레이션하다, 모의실험하다, 흉내 내다", pos: "v.", phonetic: "/ˈsɪmjuleɪt/", example: "Simulate real exam conditions." },
  "simultaneous": { meaning: "동시의, 동시 일어나는", pos: "a.", phonetic: "/ˌsaɪmlˈteɪniəs/", example: "Simultaneous interpretation of English." },
  "sincere": { meaning: "진실한, 진심 어린", pos: "a.", phonetic: "/sɪnˈsɪr/", example: "Offer sincere praise to classmates." },
  "sing": { meaning: "노래하다, 지저귀다", pos: "v.", phonetic: "/sɪŋ/", example: "Sing happy songs together." },
  "singer": { meaning: "가수, 성악가", pos: "n.", phonetic: "/ˈsɪŋər/", example: "A famous pop music singer." },
  "singular": { meaning: "단수의, 뛰어난, 독특한", pos: "a.", phonetic: "/ˈsɪŋɡjələr/", example: "Distinguish between singular and plural nouns." },
  "sister": { meaning: "자매, 언니, 누나, 여동생", pos: "n.", phonetic: "/ˈsɪstər/", example: "My older sister helps me with math." },
  "sit": { meaning: "앉다, 착석하다", pos: "v.", phonetic: "/sɪt/", example: "Sit down comfortably." },
  "site": { meaning: "장소, 부지, 사이트", pos: "n.", phonetic: "/saɪt/", example: "Visit the construction site." },
  "sketch": { meaning: "스케치하다; 스케치, 초안", pos: "v./n.", phonetic: "/sketʃ/", example: "Sketch an idea in your notebook." },
  "skill": { meaning: "기술, 솜씨, 숙련", pos: "n.", phonetic: "/skɪl/", example: "Develop English communication skills." },
  "skillful": { meaning: "숙련된, 솜씨 좋은", pos: "a.", phonetic: "/ˈskɪlfl/", example: "A skillful English writer." },
  "skirt": { meaning: "치마, 스커트", pos: "n.", phonetic: "/skɜːrt/", example: "Wear a neat school uniform skirt." },
  "sky": { meaning: "하늘", pos: "n.", phonetic: "/skaɪ/", example: "Clear blue sky on an autumn morning." },
  "skyline": { meaning: "지평선, 스카이라인", pos: "n.", phonetic: "/ˈskaɪlaɪn/", example: "The modern city skyline at night." },
  "sleep": { meaning: "잠자다; 잠, 수면", pos: "v./n.", phonetic: "/sliːp/", example: "Get eight hours of sound sleep." },
  "slight": { meaning: "약간의, 경미한; 얕보다", pos: "a./v.", phonetic: "/slaɪt/", example: "A slight improvement in grades." },
  "slope": { meaning: "경사지, 비탈; 기울어지다", pos: "n./v.", phonetic: "/sloʊp/", example: "Ski down the snowy slope." },
  "slow": { meaning: "느린; 천천히 가다", pos: "a./v.", phonetic: "/sloʊ/", example: "Turtles walk at a slow pace." },
  "small": { meaning: "작은, 소형의, 사소한", pos: "a.", phonetic: "/smɔːl/", example: "A small effort every day brings big success." },
  "smart": { meaning: "똑똑한, 영리한, 말쑥한", pos: "a.", phonetic: "/smɑːrt/", example: "Smart study habits lead to top scores." },
  "smell": { meaning: "냄새를 맡다, 냄새가 나다; 냄새", pos: "v./n.", phonetic: "/smel/", example: "Smell the fragrant spring flowers." },
  "smile": { meaning: "미소 짓다; 미소", pos: "v./n.", phonetic: "/smaɪl/", example: "A bright smile makes everyone happy." },
  "smoke": { meaning: "연기; 담배를 피우다", pos: "n./v.", phonetic: "/smoʊk/", example: "Smoke rising from the chimney." },
  "snake": { meaning: "뱀", pos: "n.", phonetic: "/sneɪk/", example: "Snakes slither quietly on the ground." },
  "snow": { meaning: "눈; 눈이 내리다", pos: "n./v.", phonetic: "/snoʊ/", example: "White snow falls softly in winter." },
  "soap": { meaning: "비누; 비누칠하다", pos: "n./v.", phonetic: "/soʊp/", example: "Wash your hands thoroughly with soap." },
  "soccer": { meaning: "축구", pos: "n.", phonetic: "/ˈsɑːkər/", example: "Play soccer with friends after school." },
  "socialize": { meaning: "사귀다, 교제하다", pos: "v.", phonetic: "/ˈsoʊʃəlaɪz/", example: "Socialize politely with peers." },
  "sock": { meaning: "양말", pos: "n.", phonetic: "/sɑːk/", example: "Wear warm wool socks in winter." },
  "sofa": { meaning: "소파, 긴 안락의자", pos: "n.", phonetic: "/ˈsoʊfə/", example: "Relax on the comfortable living room sofa." },
  "software": { meaning: "소프트웨어, 프로그램", pos: "n.", phonetic: "/ˈsɔːftwer/", example: "VocaQuest smart study software." },
  "solar": { meaning: "태양의, 태양광의", pos: "a.", phonetic: "/ˈsoʊlər/", example: "Solar energy powers modern eco-homes." },
  "sole": { meaning: "유일한, 단 하나의; 발바닥", pos: "a./n.", phonetic: "/soʊl/", example: "The sole reason for her success was effort." },
  "solemn": { meaning: "엄숙한, 진지한", pos: "a.", phonetic: "/ˈsɑːləm/", example: "A solemn promise to study hard." },
  "solidarity": { meaning: "연대, 결속", pos: "n.", phonetic: "/ˌsɑːlɪˈdærəti/", example: "Show solidarity with classmates." },
  "solitary": { meaning: "혼자의, 고독한, 외로운", pos: "a.", phonetic: "/ˈsɑːləteri/", example: "A solitary walk in the quiet park." },
  "solution": { meaning: "해결책, 정답, 용액", pos: "n.", phonetic: "/səˈluːʃn/", example: "Find the optimal solution to problems." },
  "son": { meaning: "아들", pos: "n.", phonetic: "/sʌn/", example: "Parents love their son deeply." },
  "song": { meaning: "노래, 가요", pos: "n.", phonetic: "/sɔːŋ/", example: "Listen to an uplifting English song." },
  "soon": { meaning: "곧, 머지않아", pos: "ad.", phonetic: "/suːn/", example: "Summer vacation is starting soon." },
  "sophisticated": { meaning: "정교한, 세련된, 복잡한", pos: "a.", phonetic: "/səˈfɪstɪkeɪtɪd/", example: "Sophisticated AI algorithms." },
  "soprano": { meaning: "소프라노, 최고음부", pos: "n.", phonetic: "/səˈprænoʊ/", example: "The soprano sang melodiously." },
  "sorrow": { meaning: "슬픔, 비탄", pos: "n.", phonetic: "/ˈsɑːroʊ/", example: "Share joy and lighten sorrow." },
  "soup": { meaning: "수프, 국", pos: "n.", phonetic: "/suːp/", example: "Warm tomato and vegetable soup." },
  "source": { meaning: "원천, 출처, 근원, 자료", pos: "n.", phonetic: "/sɔːrs/", example: "Cite reliable academic sources." },
  "south": { meaning: "남쪽, 남부; 남쪽의", pos: "n./a.", phonetic: "/saʊθ/", example: "Birds fly south before cold winter." },
  "sovereign": { meaning: "주권의, 최고 권력의; 군주", pos: "a./n.", phonetic: "/ˈsɑːvrɪn/", example: "A sovereign independent nation." },
  "spacious": { meaning: "넓은, 널찍한", pos: "a.", phonetic: "/ˈspeɪʃəs/", example: "A bright and spacious study hall." },
  "spark": { meaning: "불꽃, 촉발하다; 촉발시키다", pos: "n./v.", phonetic: "/spɑːrk/", example: "Spark curious interest in science." },
  "speak": { meaning: "말하다, 이야기하다, 연설하다", pos: "v.", phonetic: "/spiːk/", example: "Practice speaking English aloud." },
  "species": { meaning: "종(생물학), 종류", pos: "n.", phonetic: "/ˈspiːʃiːz/", example: "Protect endangered biological species." },
  "specific": { meaning: "구체적인, 특정한", pos: "a.", phonetic: "/spəˈsɪfɪk/", example: "Give specific English examples." },
  "spectacular": { meaning: "장관을 이루는, 화려한", pos: "a.", phonetic: "/spekˈtækjələr/", example: "A spectacular 3,000 words milestone!" },
  "spectrum": { meaning: "스펙트럼, 범위", pos: "n.", phonetic: "/ˈspektrəm/", example: "A broad spectrum of English vocabulary." },
  "speculate": { meaning: "추측하다, 사색하다", pos: "v.", phonetic: "/ˈspekjuleɪt/", example: "Speculate on future technological advances." },
  "speech": { meaning: "말, 연설, 화법, 음성", pos: "n.", phonetic: "/spiːtʃ/", example: "Deliver an inspiring graduation speech." },
  "sphere": { meaning: "구체, 영역, 분야", pos: "n.", phonetic: "/sfɪr/", example: "The sphere of public education." },
  "spirit": { meaning: "정신, 영혼, 기백", pos: "n.", phonetic: "/ˈspɪrɪt/", example: "Maintain an indomitable fighting spirit." },
  "splendid": { meaning: "화려한, 훌륭한, 대단한", pos: "a.", phonetic: "/ˈsplendɪd/", example: "A splendid performance on the exam." },
  "spontaneous": { meaning: "자발적인, 즉흥적인", pos: "a.", phonetic: "/spɑːnˈteɪniəs/", example: "Spontaneous applause from classmates." },
  "spoon": { meaning: "숟가락, 스푼", pos: "n.", phonetic: "/spuːn/", example: "Eat soup with a silver spoon." },
  "sport": { meaning: "스포츠, 운동경기", pos: "n.", phonetic: "/spɔːrt/", example: "Swimming and soccer are popular sports." },
  "spotlight": { meaning: "스포트라이트, 주목; 비추다", pos: "n./v.", phonetic: "/ˈspɑːtlaɪt/", example: "Shine the spotlight on student achievements." },
  "spring": { meaning: "봄, 샘, 용수철; 튀다", pos: "n./v.", phonetic: "/sprɪŋ/", example: "Flowers bloom beautifully in spring." },
  "stabilize": { meaning: "안정시키다, 안정되다", pos: "v.", phonetic: "/ˈsteɪbəlaɪz/", example: "Stabilize your daily study rhythm." },
  "stable": { meaning: "안정된, 견고한; 마구간", pos: "a./n.", phonetic: "/ˈsteɪbl/", example: "Maintain a stable daily routine." },
  "stadium": { meaning: "경기장, 스타디움", pos: "n.", phonetic: "/ˈsteɪdiəm/", example: "Cheer in the crowded soccer stadium." },
  "stamp": { meaning: "우표, 도장; 발을 구르다", pos: "n./v.", phonetic: "/stæmp/", example: "Stick a postal stamp on the letter." },
  "stand": { meaning: "서다, 참다; 가판대", pos: "v./n.", phonetic: "/stænd/", example: "Stand up and stretch your arms." },
  "standard": { meaning: "표준, 기준; 표준의", pos: "n./a.", phonetic: "/ˈstændərd/", example: "High standard English vocabulary." },
  "standout": { meaning: "뛰어난 사람; 두드러진", pos: "n./a.", phonetic: "/ˈstændaʊt/", example: "A standout student in linguistics." },
  "star": { meaning: "별, 스타, 주연 배우", pos: "n.", phonetic: "/stɑːr/", example: "Stars twinkle in the clear night sky." },
  "start": { meaning: "시작하다, 출발하다; 시작", pos: "v./n.", phonetic: "/stɑːrt/", example: "Start your daily vocabulary quiz." },
  "starve": { meaning: "굶주리다, 굶어 죽다", pos: "v.", phonetic: "/stɑːrv/", example: "Starve bad habits by starving them of time." },
  "station": { meaning: "역, 정거장, 방송국", pos: "n.", phonetic: "/ˈsteɪʃn/", example: "Meet friends in front of the subway station." },
  "statistic": { meaning: "통계, 통계치", pos: "n.", phonetic: "/stəˈtɪstɪk/", example: "Statistics show an upward trend." },
  "status": { meaning: "상태, 지위, 현황, 신분", pos: "n.", phonetic: "/ˈstætəs/", example: "Check your learning progress status." },
  "stay": { meaning: "머무르다, 머물다; 체류", pos: "v./n.", phonetic: "/steɪ/", example: "Stay focused on your study goals." },
  "steadfast": { meaning: "변함없는, 확고한", pos: "a.", phonetic: "/ˈstedfæst/", example: "Steadfast devotion to learning." },
  "steady": { meaning: "꾸준한, 안정된", pos: "a.", phonetic: "/ˈstedi/", example: "Maintain steady progress." },
  "stem": { meaning: "줄기; 유래하다, 막다", pos: "n./v.", phonetic: "/stem/", example: "The problem stems from ignorance." },
  "stereotype": { meaning: "고정관념; 정형화하다", pos: "n./v.", phonetic: "/ˈsteriətaɪp/", example: "Break free from narrow stereotypes." },
  "stimulate": { meaning: "자극하다, 촉진하다", pos: "v.", phonetic: "/ˈstɪmjuleɪt/", example: "Stimulate curiosity with challenging quizzes." },
  "stir": { meaning: "젓다, 흔들다; 자극", pos: "v./n.", phonetic: "/stɜːr/", example: "Stir warm tea with a spoon." },
  "stop": { meaning: "멈추다, 그만두다; 정류장", pos: "v./n.", phonetic: "/stɑːp/", example: "Stop making excuses and start studying." },
  "store": { meaning: "가게, 상점, 저장고; 저장하다", pos: "n./v.", phonetic: "/stɔːr/", example: "Buy fresh fruits at the grocery store." },
  "story": { meaning: "이야기, 줄거리, 층", pos: "n.", phonetic: "/ˈstɔːri/", example: "Read an inspiring English fairy story." },
  "strategic": { meaning: "전략적인, 중요한", pos: "a.", phonetic: "/strəˈtiːdʒɪk/", example: "Apply strategic spaced review." },
  "strategy": { meaning: "전략, 전술, 방책", pos: "n.", phonetic: "/ˈstrætədʒi/", example: "Develop a high-scoring CSAT strategy." },
  "streamline": { meaning: "합리화하다, 간소화하다", pos: "v.", phonetic: "/ˈstriːmlaɪn/", example: "Streamline your daily study habits." },
  "street": { meaning: "거리, 도로, 길", pos: "n.", phonetic: "/striːt/", example: "Walk down the peaceful street." },
  "strength": { meaning: "힘, 강점, 내구력", pos: "n.", phonetic: "/streŋθ/", example: "Build on your intellectual strengths." },
  "strengthen": { meaning: "강화하다, 튼튼하게 하다", pos: "v.", phonetic: "/ˈstreŋkθn/", example: "Strengthen long-term memory." },
  "stress": { meaning: "스트레스, 압박; 강조하다", pos: "n./v.", phonetic: "/stres/", example: "Manage stress through exercise." },
  "strict": { meaning: "엄격한, 엄한, 철저한", pos: "a.", phonetic: "/strɪkt/", example: "Follow strict grammar rules." },
  "string": { meaning: "문자열, 줄, 끈; 묶다", pos: "n./v.", phonetic: "/strɪŋ/", example: "Convert the value to a string." },
  "strive": { meaning: "분투하다, 노력하다", pos: "v.", phonetic: "/straɪv/", example: "Strive for constant improvement." },
  "structure": { meaning: "구조, 체계; 구성하다", pos: "n./v.", phonetic: "/ˈstrʌktʃər/", example: "Analyze English sentence structure." },
  "struggle": { meaning: "투쟁하다, 노력하다; 분투", pos: "v./n.", phonetic: "/ˈstrʌɡl/", example: "Struggle through difficulty to reach triumph." },
  "student": { meaning: "학생", pos: "n.", phonetic: "/ˈstuːdnt/", example: "Every student can become an English master." },
  "study": { meaning: "학습, 연구, 서재; 공부하다", pos: "n./v.", phonetic: "/ˈstʌdi/", example: "Consistent daily study brings mastery." },
  "sublime": { meaning: "숭고한, 절묘한", pos: "a.", phonetic: "/səˈblaɪm/", example: "Sublime classical orchestra harmony." },
  "submit": { meaning: "제출하다, 굴복하다", pos: "v.", phonetic: "/səbˈmɪt/", example: "Submit homework assignments on time." },
  "subsequent": { meaning: "차후의, 뒤이은", pos: "a.", phonetic: "/ˈsʌbsɪkwənt/", example: "Subsequent chapters explain grammar." },
  "substance": { meaning: "물질, 실체, 본질", pos: "n.", phonetic: "/ˈsʌbstəns/", example: "Water is a vital natural substance." },
  "substitute": { meaning: "대체하다; 대용품, 대체물", pos: "v./n.", phonetic: "/ˈsʌbstɪtuːt/", example: "Substitute honey for sugar." },
  "subtle": { meaning: "미묘한, 섬세한, 감지하기 힘든", pos: "a.", phonetic: "/ˈsʌtl/", example: "Notice subtle nuances of vocabulary." },
  "succeed": { meaning: "성공하다, 계승하다", pos: "v.", phonetic: "/səkˈsiːd/", example: "You will succeed if you persevere." },
  "sufficient": { meaning: "충분한", pos: "a.", phonetic: "/səˈfɪʃnt/", example: "Allow sufficient time for preparation." },
  "sugar": { meaning: "설탕, 당분", pos: "n.", phonetic: "/ˈʃʊɡər/", example: "Drink tea with less sugar." },
  "suggest": { meaning: "제안하다, 암시하다", pos: "v.", phonetic: "/səɡˈdʒest/", example: "Suggest an efficient study schedule." },
  "summarize": { meaning: "요약하다, 개괄하다", pos: "v.", phonetic: "/ˈsʌməraɪz/", example: "Summarize reading articles in five sentences." },
  "summary": { meaning: "요약, 개요; 요약한", pos: "n./a.", phonetic: "/ˈsʌməri/", example: "Write a one-paragraph summary." },
  "summer": { meaning: "여름", pos: "n.", phonetic: "/ˈsʌmər/", example: "Go swimming in hot summer." },
  "summit": { meaning: "정상, 꼭대기, 정기 회담", pos: "n.", phonetic: "/ˈsʌmɪt/", example: "Reach the 3,000 vocabulary summit!" },
  "sun": { meaning: "태양, 해, 햇볕", pos: "n.", phonetic: "/sʌn/", example: "The morning sun shines brightly." },
  "superior": { meaning: "우수한, 상급의; 윗사람", pos: "a./n.", phonetic: "/suːˈpɪriər/", example: "Superior memorization techniques." },
  "supervise": { meaning: "감독하다, 지도하다", pos: "v.", phonetic: "/ˈsuːpərvaɪz/", example: "Supervise laboratory experiments safely." },
  "supper": { meaning: "저녁 식사", pos: "n.", phonetic: "/ˈsʌpər/", example: "Eat a light supper before sleeping." },
  "supplement": { meaning: "보충하다; 보충물, 부록", pos: "v./n.", phonetic: "/ˈsʌplɪmənt/", example: "Supplement lessons with online tests." },
  "supply": { meaning: "공급하다; 공급, 비품", pos: "v./n.", phonetic: "/səˈplaɪ/", example: "Supply fresh learning materials." },
  "support": { meaning: "지원하다, 지지하다; 지원", pos: "v./n.", phonetic: "/səˈpɔːrt/", example: "Support classmates with kind words." },
  "suppress": { meaning: "억누르다, 진압하다, 은폐하다", pos: "v.", phonetic: "/səˈpres/", example: "Suppress distracting impulses." },
  "supreme": { meaning: "최고의, 궁극의", pos: "a.", phonetic: "/suːˈpriːm/", example: "Achieve supreme mastery in English." },
  "surface": { meaning: "표면, 외관; 드러나다", pos: "n./v.", phonetic: "/ˈsɜːrfɪs/", example: "Skim the surface of the text first." },
  "surgeon": { meaning: "외과의사", pos: "n.", phonetic: "/ˈsɜːrdʒən/", example: "The skillful surgeon performed operations." },
  "surgery": { meaning: "수술, 외과", pos: "n.", phonetic: "/ˈsɜːrdʒəri/", example: "The surgical procedure succeeded." },
  "surpass": { meaning: "능가하다, 뛰어넘다", pos: "v.", phonetic: "/sərˈpæs/", example: "Surpass your previous test records." },
  "surplus": { meaning: "잉여, 흑자; 남는", pos: "n./a.", phonetic: "/ˈsɜːrpləs/", example: "A national trade budget surplus." },
  "surrender": { meaning: "항복하다, 양도하다; 굴복", pos: "v./n.", phonetic: "/səˈrendər/", example: "Never surrender to academic despair." },
  "surround": { meaning: "둘러싸다, 에워싸다", pos: "v.", phonetic: "/səˈraʊnd/", example: "Surround yourself with inspiring books." },
  "survey": { meaning: "조사하다, 측량하다; 설문조사", pos: "v./n.", phonetic: "/ˈsɜːrveɪ/", example: "Conduct a student opinion survey." },
  "survive": { meaning: "살아남다, 생존하다", pos: "v.", phonetic: "/sərˈvaɪv/", example: "Survive and thrive in challenges." },
  "suspect": { meaning: "의심하다; 용의자", pos: "v./n.", phonetic: "/səˈspekt/", example: "Never suspect your own potential." },
  "suspend": { meaning: "중단하다, 정학시키다, 매달다", pos: "v.", phonetic: "/səˈspend/", example: "Classes were suspended during storms." },
  "sustain": { meaning: "유지하다, 지탱하다", pos: "v.", phonetic: "/səˈsteɪn/", example: "Sustain daily study motivation." },
  "sustainable": { meaning: "지속 가능한, 친환경적인", pos: "a.", phonetic: "/səˈsteɪnəbl/", example: "Sustainable green environmental habits." },
  "sweet": { meaning: "달콤한, 달콤한 것", pos: "a./n.", phonetic: "/swiːt/", example: "Ripe strawberries taste sweet." },
  "swim": { meaning: "수영하다, 헤엄치다; 수영", pos: "v./n.", phonetic: "/swɪm/", example: "Swim across the pool." },
  "symbol": { meaning: "상징, 기호, 부호", pos: "n.", phonetic: "/ˈsɪmbl/", example: "The white dove is a symbol of peace." },
  "sympathize": { meaning: "동정하다, 공감하다", pos: "v.", phonetic: "/ˈsɪmpəθaɪz/", example: "Sympathize with friends in sorrow." },
  "sympathy": { meaning: "동정, 공감, 지지", pos: "n.", phonetic: "/ˈsɪmpəθi/", example: "Express warm sympathy to the grieving." },
  "symphony": { meaning: "교향곡, 심포니", pos: "n.", phonetic: "/ˈsɪmfəni/", example: "Beethoven's Ninth Symphony." },
  "symptom": { meaning: "증상, 징후", pos: "n.", phonetic: "/ˈsɪmptəm/", example: "Fever is a common illness symptom." },
  "syndrome": { meaning: "증후군, 복합적 증상", pos: "n.", phonetic: "/ˈsɪndroʊm/", example: "Chronic fatigue syndrome." },
  "synergy": { meaning: "시너지 효과, 동반 상승", pos: "n.", phonetic: "/ˈsɪnərdʒi/", example: "Teamwork creates powerful synergy." },
  "synthesize": { meaning: "종합하다, 합성하다", pos: "v.", phonetic: "/ˈsɪnθəsaɪz/", example: "Synthesize facts into clear conclusions." },
  "system": { meaning: "체계, 시스템, 제도, 조직", pos: "n.", phonetic: "/ˈsɪstəm/", example: "The computer system operates smoothly." },
  "systematic": { meaning: "체계적인, 체계화된", pos: "a.", phonetic: "/ˌsɪstəˈmætɪk/", example: "A systematic 3,000 words curriculum." },
  "table": { meaning: "표, 식탁, 테이블", pos: "n.", phonetic: "/ˈteɪbl/", example: "Organize the information in a table." },
  "tactic": { meaning: "전술, 전략, 방책", pos: "n.", phonetic: "/ˈtæktɪk/", example: "Use smart test-taking tactics." },
  "tactical": { meaning: "전술적인, 전략적인", pos: "a.", phonetic: "/ˈtæktɪkl/", example: "Tactical quiz answering strategies." },
  "talent": { meaning: "재능, 장기", pos: "n.", phonetic: "/ˈtælənt/", example: "Cultivate your language talent." },
  "tall": { meaning: "키가 큰, 높은", pos: "a.", phonetic: "/tɔːl/", example: "Tall pine trees in the forest." },
  "tangible": { meaning: "만질 수 있는, 실체적인", pos: "a.", phonetic: "/ˈtændʒəbl/", example: "Achieve tangible reading improvement." },
  "target": { meaning: "목표, 표적; 목표로 삼다", pos: "n./v.", phonetic: "/ˈtɑːrɡɪt/", example: "Hit the 3,000 words target!" },
  "tariff": { meaning: "관세, 요금표", pos: "n.", phonetic: "/ˈtærɪf/", example: "Lower international trade tariffs." },
  "taste": { meaning: "맛보다; 맛, 취향", pos: "v./n.", phonetic: "/teɪst/", example: "This homemade soup tastes delicious." },
  "tea": { meaning: "차, 홍차, 녹차", pos: "n.", phonetic: "/tiː/", example: "Drink a cup of warm chamomile tea." },
  "teach": { meaning: "가르치다, 교수하다", pos: "v.", phonetic: "/tiːtʃ/", example: "Passionate teachers inspire lifelong learning." },
  "teacher": { meaning: "선생님, 교사", pos: "n.", phonetic: "/ˈtiːtʃər/", example: "Respect your kind and devoted teachers." },
  "team": { meaning: "팀, 팀을 이루다", pos: "n./v.", phonetic: "/tiːm/", example: "Work together as a winning team." },
  "technical": { meaning: "기술적인, 전문적인", pos: "a.", phonetic: "/ˈteknɪkl/", example: "Understand technical scientific terms." },
  "technology": { meaning: "기술, 과학기술", pos: "n.", phonetic: "/tekˈnɑːlədʒi/", example: "Modern educational technology." },
  "telescope": { meaning: "망원경", pos: "n.", phonetic: "/ˈtelɪskoʊp/", example: "Observe distant stars through a telescope." },
  "tell": { meaning: "말하다, 알리다, 구별하다", pos: "v.", phonetic: "/tel/", example: "Tell me an interesting story." },
  "temporary": { meaning: "일시적인, 임시의", pos: "a.", phonetic: "/ˈtempəreri/", example: "Setbacks are only temporary." },
  "tend": { meaning: "~하는 경향이 있다, 돌보다", pos: "v.", phonetic: "/tend/", example: "Humans tend to repeat habits." },
  "tendency": { meaning: "경향, 성향, 추세", pos: "n.", phonetic: "/ˈtendənsi/", example: "A positive upward scoring tendency." },
  "tension": { meaning: "긴장, 갈등, 장력", pos: "n.", phonetic: "/ˈtenʃn/", example: "Relieve muscle tension with stretching." },
  "terminal": { meaning: "말기의, 최종적인; 종점, 터미널", pos: "a./n.", phonetic: "/ˈtɜːrmɪnl/", example: "The express bus terminal." },
  "terminate": { meaning: "끝내다, 종결시키다", pos: "v.", phonetic: "/ˈtɜːrmɪneɪt/", example: "Terminate distractions while studying." },
  "terrain": { meaning: "지형, 지역", pos: "n.", phonetic: "/təˈreɪn/", example: "Hike over rugged mountain terrain." },
  "territory": { meaning: "영토, 영역, 구역", pos: "n.", phonetic: "/ˈterətɔːri/", example: "Explore new academic territories." },
  "test": { meaning: "시험, 검사, 테스트; 시험하다", pos: "n./v.", phonetic: "/test/", example: "Take a practice test before the exam." },
  "testimony": { meaning: "증언, 증거", pos: "n.", phonetic: "/ˈtestɪmoʊni/", example: "A clear testimony of student effort." },
  "text": { meaning: "본문, 글, 텍스트, 교재", pos: "n.", phonetic: "/tekst/", example: "Read the English text carefully." },
  "textbook": { meaning: "교과서, 교재; 모범적인", pos: "n./a.", phonetic: "/ˈtekstbʊk/", example: "Study from accredited English textbooks." },
  "thank": { meaning: "감사하다; (복수) 감사", pos: "v./n.", phonetic: "/θæŋk/", example: "Thank you for your kind assistance." },
  "theme": { meaning: "주제, 테마", pos: "n.", phonetic: "/θiːm/", example: "The main theme of the novel." },
  "theorem": { meaning: "정리(수학), 원리", pos: "n.", phonetic: "/ˈθiːərəm/", example: "The Pythagorean theorem in geometry." },
  "theory": { meaning: "이론, 학설, 원리", pos: "n.", phonetic: "/ˈθɪri/", example: "Einstein's theory of relativity." },
  "therapy": { meaning: "치료, 요법", pos: "n.", phonetic: "/ˈθerəpi/", example: "Music therapy relieves stress." },
  "thereby": { meaning: "그렇게 함으로써, 그것 때문에", pos: "ad.", phonetic: "/ˌðerˈbaɪ/", example: "Study daily, thereby mastering English." },
  "thermal": { meaning: "열의, 보온의; 온천", pos: "a./n.", phonetic: "/ˈθɜːrml/", example: "Wear warm thermal clothing in winter." },
  "thesis": { meaning: "논문, 학위논문, 논제", pos: "n.", phonetic: "/ˈθiːsɪs/", example: "Write a graduation research thesis." },
  "thirsty": { meaning: "목마른, 갈증 나는", pos: "a.", phonetic: "/ˈθɜːrsti/", example: "Drink cold water when you are thirsty." },
  "thorough": { meaning: "철저한, 빈틈없는, 꼼꼼한", pos: "a.", phonetic: "/ˈθɜːroʊ/", example: "Conduct a thorough grammar review." },
  "threat": { meaning: "위협, 협박", pos: "n.", phonetic: "/θret/", example: "Pollution poses a threat to wildlife." },
  "threshold": { meaning: "문턱, 기준점, 한계점", pos: "n.", phonetic: "/ˈθreʃhoʊld/", example: "Cross the threshold of adulthood." },
  "thrive": { meaning: "번창하다, 잘 자라다", pos: "v.", phonetic: "/θraɪv/", example: "Thrive in supportive school environments." },
  "ticket": { meaning: "티켓, 표, 승차권", pos: "n.", phonetic: "/ˈtɪkɪt/", example: "Buy a movie ticket online." },
  "tiger": { meaning: "호랑이", pos: "n.", phonetic: "/ˈtaɪɡər/", example: "The brave tiger is a symbol of Korea." },
  "time": { meaning: "시간, 시기, 때; 시간을 재다", pos: "n./v.", phonetic: "/taɪm/", example: "Time management is essential." },
  "timeless": { meaning: "영원한, 시대를 초월한", pos: "a.", phonetic: "/ˈtaɪmləs/", example: "Timeless wisdom from classic literature." },
  "tired": { meaning: "피곤한, 지친, 싫증 난", pos: "a.", phonetic: "/ˈtaɪərd/", example: "Take a restful nap when you feel tired." },
  "title": { meaning: "제목, 표제, 직함; 제목을 붙이다", pos: "n./v.", phonetic: "/ˈtaɪtl/", example: "Choose an engaging title for your essay." },
  "today": { meaning: "오늘, 오늘날; 오늘", pos: "n./ad.", phonetic: "/təˈdeɪ/", example: "Start learning ten new words today." },
  "token": { meaning: "토큰, 표시, 징표, 상품권", pos: "n.", phonetic: "/ˈtoʊkən/", example: "A gift given as a token of gratitude." },
  "tolerance": { meaning: "관용, 포용력", pos: "n.", phonetic: "/ˈtɑːlərəns/", example: "Practice tolerance and understanding." },
  "tolerate": { meaning: "용인하다, 참다, 견디다", pos: "v.", phonetic: "/ˈtɑːləreɪt/", example: "Tolerate different viewpoints with grace." },
  "tomato": { meaning: "토마토", pos: "n.", phonetic: "/təˈmeɪtoʊ/", example: "Fresh red tomatoes are good for health." },
  "tomorrow": { meaning: "내일; 내일에", pos: "n./ad.", phonetic: "/təˈmɔːroʊ/", example: "See you in class tomorrow morning!" },
  "tongue": { meaning: "혀, 언어", pos: "n.", phonetic: "/tʌŋ/", example: "Mother tongue language." },
  "tooth": { meaning: "이, 치아 (복수: teeth)", pos: "n.", phonetic: "/tuːθ/", example: "Brush your teeth three times a day." },
  "topic": { meaning: "주제, 화제", pos: "n.", phonetic: "/ˈtɑːpɪk/", example: "Choose an interesting presentation topic." },
  "topology": { meaning: "위상수학, 지세", pos: "n.", phonetic: "/təˈpɑːlədʒi/", example: "Network topology configurations." },
  "touch": { meaning: "만지다, 감동시키다; 촉감", pos: "v./n.", phonetic: "/tʌtʃ/", example: "Touch the screen to start the quiz." },
  "towel": { meaning: "수건, 타월", pos: "n.", phonetic: "/ˈtaʊəl/", example: "Dry your hands with a clean towel." },
  "town": { meaning: "마을, 읍, 도시", pos: "n.", phonetic: "/taʊn/", example: "Live in a peaceful rural town." },
  "toxic": { meaning: "유독한, 해로운", pos: "a.", phonetic: "/ˈtɑːksɪk/", example: "Avoid toxic chemicals." },
  "toy": { meaning: "장난감", pos: "n.", phonetic: "/tɔɪ/", example: "Children love playing with creative toys." },
  "trace": { meaning: "추적하다, 밝혀내다; 자취, 흔적", pos: "v./n.", phonetic: "/treɪs/", example: "Trace the origin of English words." },
  "tradition": { meaning: "전통, 관습", pos: "n.", phonetic: "/trəˈdɪʃn/", example: "Respect noble cultural traditions." },
  "train": { meaning: "기차, 열차; 훈련하다", pos: "n./v.", phonetic: "/treɪn/", example: "Take the high-speed KTX train." },
  "trait": { meaning: "특성, 특징, 이목구비", pos: "n.", phonetic: "/treɪt/", example: "Perseverance is a noble human trait." },
  "trajectory": { meaning: "궤적, 궤도, 경로", pos: "n.", phonetic: "/trəˈdʒektəri/", example: "A soaring upward learning trajectory." },
  "transaction": { meaning: "거래, 매매, 처리", pos: "n.", phonetic: "/trænˈzækʃn/", example: "Secure online banking transactions." },
  "transcend": { meaning: "초월하다, 능가하다", pos: "v.", phonetic: "/trænˈsend/", example: "Transcend past limits through study." },
  "transform": { meaning: "변형시키다, 탈바꿈하다", pos: "v.", phonetic: "/trænsˈfɔːrm/", example: "Transform your English vocabulary size." },
  "transition": { meaning: "이행, 과도기, 전환", pos: "n.", phonetic: "/trænˈzɪʃn/", example: "The transition from middle to high school." },
  "translate": { meaning: "번역하다, 통역하다", pos: "v.", phonetic: "/trænzˈleɪt/", example: "Translate English sentences into natural Korean." },
  "transmit": { meaning: "전송하다, 전달하다", pos: "v.", phonetic: "/trænzˈmɪt/", example: "Transmit knowledge across generations." },
  "transparent": { meaning: "투명한, 명백한", pos: "a.", phonetic: "/trænsˈpærənt/", example: "Clear transparent glass windows." },
  "transport": { meaning: "수송하다, 운송하다; 수송", pos: "v./n.", phonetic: "/ˈtrænspɔːrt/", example: "Public transportation systems." },
  "trauma": { meaning: "정신적 외상, 트라우마", pos: "n.", phonetic: "/ˈtraʊmə/", example: "Overcome emotional trauma with support." },
  "travel": { meaning: "여행하다; 여행", pos: "v./n.", phonetic: "/ˈtrævl/", example: "Travel to exciting new countries." },
  "traverse": { meaning: "가로지르다, 횡단하다", pos: "v.", phonetic: "/trəˈvɜːrs/", example: "Traverse continents in world travel." },
  "treasure": { meaning: "보물, 귀중품; 소중히 여기다", pos: "n./v.", phonetic: "/ˈtreʒər/", example: "A 3,000-word vocabulary is a lifelong treasure." },
  "treaty": { meaning: "조약, 협정", pos: "n.", phonetic: "/ˈtriːti/", example: "Sign international peace treaties." },
  "tree": { meaning: "나무", pos: "n.", phonetic: "/triː/", example: "Plant a green tree for the environment." },
  "tremble": { meaning: "떨다, 떨리다; 떨림", pos: "v./n.", phonetic: "/ˈtrembl/", example: "Hands tremble with joyous excitement." },
  "tremendous": { meaning: "엄청난, 대단한", pos: "a.", phonetic: "/trəˈmendəs/", example: "A tremendous milestone of 3,000 words!" },
  "trend": { meaning: "경향, 추세, 유행", pos: "n.", phonetic: "/trend/", example: "Follow current global educational trends." },
  "trial": { meaning: "재판, 시험, 시도, 시련", pos: "n.", phonetic: "/ˈtraɪəl/", example: "Trial and error leads to mastery." },
  "tribe": { meaning: "부족, 종족, 집단", pos: "n.", phonetic: "/traɪb/", example: "Ancient native tribes." },
  "trigger": { meaning: "유발하다, 촉발하다; 방아쇠", pos: "v./n.", phonetic: "/ˈtrɪɡər/", example: "Quizzes trigger active neural memory." },
  "trip": { meaning: "여행, 짧은 여행; 발을 헛디디다", pos: "n./v.", phonetic: "/trɪp/", example: "Have a wonderful school field trip!" },
  "triumph": { meaning: "승리, 대성공; 승리하다", pos: "n./v.", phonetic: "/ˈtraɪʌmf/", example: "Celebrate your magnificent English triumph!" },
  "trophy": { meaning: "트로피, 우승컵", pos: "n.", phonetic: "/ˈtroʊfi/", example: "Hold up the spelling bee championship trophy." },
  "tropical": { meaning: "열대의, 열대 지방의", pos: "a.", phonetic: "/ˈtrɑːpɪkl/", example: "Lush green tropical rainforests." },
  "truck": { meaning: "트럭, 화물차", pos: "n.", phonetic: "/trʌk/", example: "The truck delivers fresh groceries." },
  "trust": { meaning: "신뢰하다, 믿다; 신뢰", pos: "v./n.", phonetic: "/trʌst/", example: "Build trust with your friends." },
  "truth": { meaning: "진실, 사실, 진리", pos: "n.", phonetic: "/truːθ/", example: "Seek the truth through science." },
  "turn": { meaning: "돌다, 회전하다, 차례가 되다; 차례", pos: "v./n.", phonetic: "/tɜːrn/", example: "It is your turn to solve the quiz." },
  "twilight": { meaning: "황혼, 땅거미", pos: "n.", phonetic: "/ˈtwaɪlaɪt/", example: "The soft purple glow of twilight." },
  "type": { meaning: "유형, 종류; 타자 치다, 입력하다", pos: "n./v.", phonetic: "/taɪp/", example: "Select the correct type of question." },
  "typical": { meaning: "전형적인, 보통의", pos: "a.", phonetic: "/ˈtɪpɪkl/", example: "This is a typical example." },
  "ultimate": { meaning: "궁극적인, 최고의; 궁극", pos: "a./n.", phonetic: "/ˈʌltɪmət/", example: "Reach the ultimate 3,000 words goal!" },
  "umbrella": { meaning: "우산, 양산", pos: "n.", phonetic: "/ʌmˈbrelə/", example: "Bring an umbrella on rainy days." },
  "unanimous": { meaning: "만장일치의, 전원동의의", pos: "a.", phonetic: "/juˈnænɪməs/", example: "A unanimous committee vote." },
  "uncle": { meaning: "삼촌, 외삼촌, 고모부, 이모부", pos: "n.", phonetic: "/ˈʌŋkl/", example: "My uncle is a kind high school teacher." },
  "under": { meaning: "~의 아래에, 밑에", pos: "prep.", phonetic: "/ˈʌndər/", example: "The cat is sleeping under the table." },
  "undergo": { meaning: "겪다, 경험하다, 받다", pos: "v.", phonetic: "/ˌʌndərˈɡoʊ/", example: "Undergo rapid language fluency growth." },
  "underlie": { meaning: "기저를 이루다, ~의 밑에 있다", pos: "v.", phonetic: "/ˌʌndərˈlaɪ/", example: "Principles that underlie science." },
  "undermine": { meaning: "약화시키다, 훼손하다", pos: "v.", phonetic: "/ˌʌndərˈmaɪn/", example: "Lack of sleep undermines memory." },
  "underscore": { meaning: "강조하다, 밑줄을 긋다", pos: "v.", phonetic: "/ˌʌndərˈskɔːr/", example: "Underscore the importance of review." },
  "understand": { meaning: "이해하다, 알아듣다", pos: "v.", phonetic: "/ˌʌndərˈstænd/", example: "Understand the core meaning of words." },
  "undertake": { meaning: "착수하다, 떠맡다", pos: "v.", phonetic: "/ˌʌndərˈteɪk/", example: "Undertake the 3,000 vocabulary quest." },
  "unfold": { meaning: "펼쳐지다, 전개되다, 밝히다", pos: "v.", phonetic: "/ʌnˈfoʊld/", example: "Events unfold dramatically." },
  "uniform": { meaning: "일정한, 균일한; 교복, 제복", pos: "a./n.", phonetic: "/ˈjuːnɪfɔːrm/", example: "Wear school uniform neatly." },
  "unify": { meaning: "통합하다, 통일하다", pos: "v.", phonetic: "/ˈjuːnɪfaɪ/", example: "Unify vocabulary and grammar study." },
  "unique": { meaning: "독특한, 유일무이한", pos: "a.", phonetic: "/juˈniːk/", example: "Each student has unique talents." },
  "unity": { meaning: "통일, 단결, 조화", pos: "n.", phonetic: "/ˈjuːnəti/", example: "Unity is strength." },
  "universal": { meaning: "보편적인, 전 인류의, 우주의", pos: "a.", phonetic: "/ˌjuːnɪˈvɜːrsl/", example: "Music is a universal language." },
  "universe": { meaning: "우주, 세계", pos: "n.", phonetic: "/ˈjuːnɪvɜːrs/", example: "Explore the vast mysteries of the universe." },
  "unprecedented": { meaning: "전례 없는, 유례없는", pos: "a.", phonetic: "/ʌnˈpresɪdentɪd/", example: "Unprecedented technological progress." },
  "upgrade": { meaning: "업그레이드하다, 향상시키다", pos: "v./n.", phonetic: "/ˌʌpˈɡreɪd/", example: "Upgrade your vocabulary to 3,000 words." },
  "uphold": { meaning: "유지하다, 옹호하다", pos: "v.", phonetic: "/ʌpˈhoʊld/", example: "Uphold academic honesty and integrity." },
  "urban": { meaning: "도시의, 도회지의", pos: "a.", phonetic: "/ˈɜːrbən/", example: "Urban public transit systems." },
  "urge": { meaning: "촉구하다, 강력히 권하다; 충동", pos: "v./n.", phonetic: "/ɜːrdʒ/", example: "Teachers urge daily reading." },
  "urgent": { meaning: "긴급한, 시급한", pos: "a.", phonetic: "/ˈɜːrdʒənt/", example: "An urgent medical emergency." },
  "user": { meaning: "사용자, 이용자, 유저", pos: "n.", phonetic: "/ˈjuːzər/", example: "Provide a seamless user experience." },
  "utilize": { meaning: "활용하다, 이용하다", pos: "v.", phonetic: "/ˈjuːtəlaɪz/", example: "Utilize spaced repetition flashcards." },
  "vacant": { meaning: "비어 있는, 공석의", pos: "a.", phonetic: "/ˈveɪkənt/", example: "Sit in the vacant classroom seat." },
  "vacation": { meaning: "방학, 휴가", pos: "n.", phonetic: "/veɪˈkeɪʃn/", example: "Enjoy a restful summer vacation." },
  "vague": { meaning: "모호한, 희미한, 애매한", pos: "a.", phonetic: "/veɪɡ/", example: "Avoid vague generalizations in essays." },
  "valid": { meaning: "유효한, 타당한, 확실한", pos: "a.", phonetic: "/ˈvælɪd/", example: "A valid scientific argument." },
  "validate": { meaning: "입증하다, 유효하게 하다", pos: "v.", phonetic: "/ˈvælɪdeɪt/", example: "Validate your study progress with tests." },
  "validity": { meaning: "타당성, 유효성", pos: "n.", phonetic: "/vəˈlɪdəti/", example: "Verify the scientific validity of hypotheses." },
  "valor": { meaning: "용기, 용맹", pos: "n.", phonetic: "/ˈvælər/", example: "Decorate heroes for great valor." },
  "valuable": { meaning: "가치 있는, 귀중한", pos: "a.", phonetic: "/ˈvæljuəbl/", example: "Learn 3,000 valuable English words." },
  "value": { meaning: "가치, 값; 소중히 여기다", pos: "n./v.", phonetic: "/ˈvæljuː/", example: "Honesty is a core value in life." },
  "vanish": { meaning: "사라지다, 자취를 감추다", pos: "v.", phonetic: "/ˈvænɪʃ/", example: "Clouds vanish in bright sunshine." },
  "vapor": { meaning: "증기, 수증기", pos: "n.", phonetic: "/ˈveɪpər/", example: "Water vapor rises and forms clouds." },
  "variable": { meaning: "변수; 변하기 쉬운", pos: "n./a.", phonetic: "/ˈveriəbl/", example: "Solve for variable X in algebra." },
  "variation": { meaning: "변화, 변형, 차이", pos: "n.", phonetic: "/ˌveriˈeɪʃn/", example: "Observe phonetic dialect variations." },
  "variety": { meaning: "다양성, 품종, 여러 가지", pos: "n.", phonetic: "/vəˈraɪəti/", example: "A wide variety of English study modes." },
  "various": { meaning: "다양한, 여러 가지의", pos: "a.", phonetic: "/ˈveriəs/", example: "Practice various quiz formats." },
  "vary": { meaning: "다양하다, 다르다, 바꾸다", pos: "v.", phonetic: "/ˈveri/", example: "Opinions vary among students." },
  "vast": { meaning: "광대한, 방대한, 거대한", pos: "a.", phonetic: "/væst/", example: "The vast ocean of knowledge." },
  "vector": { meaning: "벡터, 방향량", pos: "n.", phonetic: "/ˈvektər/", example: "Calculate velocity vectors in physics." },
  "vehicle": { meaning: "탈것, 차량, 수단", pos: "n.", phonetic: "/ˈviːɪkl/", example: "Electric vehicles reduce pollution." },
  "venture": { meaning: "모험, 벤처 사업; 감행하다", pos: "n./v.", phonetic: "/ˈventʃər/", example: "A bold new learning venture." },
  "verbal": { meaning: "구두의, 말의, 언어의", pos: "a.", phonetic: "/ˈvɜːrbl/", example: "Develop verbal communication skills." },
  "verify": { meaning: "확인하다, 검증하다", pos: "v.", phonetic: "/ˈverɪfaɪ/", example: "Verify your answers carefully." },
  "versatile": { meaning: "다재다능한, 다용도의", pos: "a.", phonetic: "/ˈvɜːrsətl/", example: "A versatile study application." },
  "version": { meaning: "버전, 판, 해석", pos: "n.", phonetic: "/ˈvɜːrʒn/", example: "The latest updated app version." },
  "vertical": { meaning: "수직의, 세로의; 수직선", pos: "a./n.", phonetic: "/ˈvɜːrtɪkl/", example: "A steep vertical cliff." },
  "vessel": { meaning: "선박, 배, 혈관, 그릇", pos: "n.", phonetic: "/ˈvesl/", example: "Blood vessels circulate oxygen." },
  "via": { meaning: "~을 통하여, ~을 경유하여", pos: "prep.", phonetic: "/ˈvaɪə/", example: "Send quiz results via email." },
  "vibrant": { meaning: "생생한, 활기찬", pos: "a.", phonetic: "/ˈvaɪbrənt/", example: "A vibrant and energetic classroom." },
  "vibrate": { meaning: "진동하다, 떨리다", pos: "v.", phonetic: "/ˈvaɪbreɪt/", example: "Strings vibrate to produce musical notes." },
  "victim": { meaning: "피해자, 희생자", pos: "n.", phonetic: "/ˈvɪktɪm/", example: "Aid earthquake victims." },
  "victor": { meaning: "승리자, 우승자", pos: "n.", phonetic: "/ˈvɪktər/", example: "Cheer for the spelling bee victor." },
  "victorious": { meaning: "승리한, 승리를 거둔", pos: "a.", phonetic: "/vɪkˈtɔːriəs/", example: "The victorious school team." },
  "victory": { meaning: "승리, 성공", pos: "n.", phonetic: "/ˈvɪktəri/", example: "A grand victory of mastering 3,000 words!" },
  "view": { meaning: "보다; 견해, 전망, 시야", pos: "v./n.", phonetic: "/vjuː/", example: "View your personal study statistics." },
  "vigilance": { meaning: "경계, 조심", pos: "n.", phonetic: "/ˈvɪdʒɪləns/", example: "Maintain vigilance against distractions." },
  "vigorous": { meaning: "활발한, 원기 왕성한", pos: "a.", phonetic: "/ˈvɪɡərəs/", example: "Engage in vigorous daily exercise." },
  "village": { meaning: "마을, 시골 마을", pos: "n.", phonetic: "/ˈvɪlɪdʒ/", example: "A peaceful mountain village." },
  "violate": { meaning: "위반하다, 침해하다, 훼손하다", pos: "v.", phonetic: "/ˈvaɪəleɪt/", example: "Do not violate copyright rules." },
  "violence": { meaning: "폭력, 맹렬함", pos: "n.", phonetic: "/ˈvaɪələns/", example: "Zero tolerance for school violence." },
  "violin": { meaning: "바이올린", pos: "n.", phonetic: "/ˌvaɪəˈlɪn/", example: "Play classical violin tunes." },
  "virtual": { meaning: "가상의, 사실상의", pos: "a.", phonetic: "/ˈvɜːrtʃuəl/", example: "Study with virtual AI interactive flashcards." },
  "virtue": { meaning: "미덕, 덕목, 장점", pos: "n.", phonetic: "/ˈvɜːrtʃuː/", example: "Patience and perseverance are great virtues." },
  "visible": { meaning: "눈에 보이는, 뚜렷한", pos: "a.", phonetic: "/ˈvɪzəbl/", example: "Visible daily improvement in English." },
  "vision": { meaning: "비전, 시력, 미래상, 통찰", pos: "n.", phonetic: "/ˈvɪʒn/", example: "Have a clear vision for your future." },
  "visionary": { meaning: "선견지명 있는; 비전가", pos: "a./n.", phonetic: "/ˈvɪʒəneri/", example: "A visionary educator inspiring students." },
  "visit": { meaning: "방문하다, 찾아가다; 방문", pos: "v./n.", phonetic: "/ˈvɪzɪt/", example: "Visit grandparents during holidays." },
  "visualize": { meaning: "시각화하다, 마음속에 그리다", pos: "v.", phonetic: "/ˈvɪʒuəlaɪz/", example: "Visualize achieving top exam marks." },
  "vital": { meaning: "필수적인, 생명의, 중대한", pos: "a.", phonetic: "/ˈvaɪtl/", example: "Vocabulary is vital to reading comprehension." },
  "vitality": { meaning: "활력, 생기", pos: "n.", phonetic: "/vaɪˈtæləti/", example: "Full of youth and intellectual vitality." },
  "vivid": { meaning: "생생한, 선명한", pos: "a.", phonetic: "/ˈvɪvɪd/", example: "Vivid memories of learning triumphs." },
  "vocabulary": { meaning: "어휘, 어휘력, 단어집", pos: "n.", phonetic: "/vəˈkæbjəleri/", example: "Expand your English vocabulary exponentially." },
  "vocal": { meaning: "목소리의, 발성의, 솔직한", pos: "a.", phonetic: "/ˈvoʊkl/", example: "Practice vocal English pronunciation aloud." },
  "voice": { meaning: "목소리, 음성", pos: "n.", phonetic: "/vɔɪs/", example: "Speak in a clear and confident voice." },
  "volatile": { meaning: "변덕스러운, 휘발성의", pos: "a.", phonetic: "/ˈvɑːlətl/", example: "Stabilize volatile mood through sports." },
  "volcano": { meaning: "화산", pos: "n.", phonetic: "/vɑːlˈkeɪnoʊ/", example: "An active volcanic eruption." },
  "voluntary": { meaning: "자발적인, 자원의", pos: "a.", phonetic: "/ˈvɑːləntri/", example: "Voluntary community service." },
  "volunteer": { meaning: "자원봉사자; 자원하다", pos: "n./v.", phonetic: "/ˌvɑːlənˈtɪr/", example: "Volunteer at the local library." },
  "voyage": { meaning: "항해, 긴 여행; 항해하다", pos: "n./v.", phonetic: "/ˈvɔɪɪdʒ/", example: "A wonderful voyage of English learning." },
  "vulnerable": { meaning: "취약한, 상처받기 쉬운", pos: "a.", phonetic: "/ˈvʌlnərəbl/", example: "Strengthen vulnerable vocabulary areas." },
  "wage": { meaning: "임금, 급여", pos: "n.", phonetic: "/weɪdʒ/", example: "Raise the minimum wage." },
  "wait": { meaning: "기다리다, 대기하다", pos: "v.", phonetic: "/weɪt/", example: "Wait for the green pedestrian light." },
  "walk": { meaning: "걷다, 산책하다; 산책", pos: "v./n.", phonetic: "/wɔːk/", example: "Walk thirty minutes every morning." },
  "wall": { meaning: "벽, 담, 성벽", pos: "n.", phonetic: "/wɔːl/", example: "Hang a world map on the bedroom wall." },
  "wander": { meaning: "거닐다, 헤매다", pos: "v.", phonetic: "/ˈwɑːndər/", example: "Wander through the peaceful library." },
  "want": { meaning: "원하다, 바라다; 필요", pos: "v./n.", phonetic: "/wɑːnt/", example: "I want to become fluent in English." },
  "warm": { meaning: "따뜻한, 훈훈한; 데우다", pos: "a./v.", phonetic: "/wɔːrm/", example: "Drink a warm cup of herbal tea." },
  "warmth": { meaning: "따뜻함, 온기, 친절", pos: "n.", phonetic: "/wɔːrmθ/", example: "Feel the warmth of kind teacher encouragement." },
  "warn": { meaning: "경고하다, 주의를 주다", pos: "v.", phonetic: "/wɔːrn/", example: "Warn against reckless spending." },
  "warrant": { meaning: "보증하다; 영장, 정당한 이유", pos: "v./n.", phonetic: "/ˈwɔːrənt/", example: "Effort warrants great future rewards." },
  "wash": { meaning: "씻다, 세탁하다; 세탁", pos: "v./n.", phonetic: "/wɔːʃ/", example: "Wash your hands before eating." },
  "waste": { meaning: "낭비하다; 낭비, 쓰레기", pos: "v./n.", phonetic: "/weɪst/", example: "Never waste precious study time." },
  "watch": { meaning: "보다, 지켜보다; 손목시계", pos: "v./n.", phonetic: "/wɑːtʃ/", example: "Look at your wristwatch for time." },
  "water": { meaning: "물; 물을 주다", pos: "n./v.", phonetic: "/ˈwɔːtər/", example: "Drink plenty of clean fresh water." },
  "way": { meaning: "길, 방법, 방식, 방향", pos: "n.", phonetic: "/weɪ/", example: "Where there is a will, there is a way." },
  "wealth": { meaning: "부, 재산, 풍부", pos: "n.", phonetic: "/welθ/", example: "A wealth of 3,000 words in your mind." },
  "weapon": { meaning: "무기, 수단", pos: "n.", phonetic: "/ˈwepən/", example: "Knowledge is the greatest weapon." },
  "wear": { meaning: "입다, 착용하다, 닳다", pos: "v.", phonetic: "/wer/", example: "Wear comfortable sneakers for running." },
  "weather": { meaning: "날씨, 기상", pos: "n.", phonetic: "/ˈweðər/", example: "The weather is bright and sunny today." },
  "week": { meaning: "주, 1주일", pos: "n.", phonetic: "/wiːk/", example: "Learn fifty words this week." },
  "weight": { meaning: "무게, 체중, 중요성", pos: "n.", phonetic: "/weɪt/", example: "Lift weights to build strength." },
  "weird": { meaning: "기이한, 이상한", pos: "a.", phonetic: "/wɪrd/", example: "A weird and funny English idiom." },
  "welcome": { meaning: "환영하다; 환영받는; 환영", pos: "v./a./n.", phonetic: "/ˈwelkəm/", example: "Welcome to VocaQuest!" },
  "welfare": { meaning: "복지, 후생, 안녕", pos: "n.", phonetic: "/ˈwelfer/", example: "Promote public health and welfare." },
  "west": { meaning: "서쪽, 서부; 서쪽의", pos: "n./a.", phonetic: "/west/", example: "The sun sets in the west." },
  "whereas": { meaning: "~인 반면에, ~임에 비하여", pos: "conj.", phonetic: "/werˈæz/", example: "Some prefer math, whereas others prefer English." },
  "whisper": { meaning: "속삭이다; 속삭임", pos: "v./n.", phonetic: "/ˈwɪspər/", example: "Whisper quietly in the reading room." },
  "white": { meaning: "하얀, 흰색의; 흰색", pos: "a./n.", phonetic: "/waɪt/", example: "Fluffy white clouds in the blue sky." },
  "wholesale": { meaning: "도매의, 대규모의; 도매로", pos: "a./ad.", phonetic: "/ˈhoʊlseɪl/", example: "Buy stationery at wholesale prices." },
  "widespread": { meaning: "널리 퍼진, 광범위한", pos: "a.", phonetic: "/ˈwaɪdspred/", example: "Widespread praise for the 3,000 dictionary." },
  "wilderness": { meaning: "황야, 황무지", pos: "n.", phonetic: "/ˈwɪldərnəs/", example: "Hike through the majestic wilderness." },
  "wind": { meaning: "바람; 감다", pos: "n./v.", phonetic: "/wɪnd/", example: "A gentle cool autumn wind." },
  "window": { meaning: "창문, 창", pos: "n.", phonetic: "/ˈwɪndoʊ/", example: "Open the window for fresh air." },
  "winter": { meaning: "겨울", pos: "n.", phonetic: "/ˈwɪntər/", example: "Snow falls quietly in cold winter." },
  "wisdom": { meaning: "지혜, 현명함", pos: "n.", phonetic: "/ˈwɪzdəm/", example: "Gain lifelong wisdom through books." },
  "withdraw": { meaning: "인출하다, 철회하다, 물러나다", pos: "v.", phonetic: "/wɪðˈdrɔː/", example: "Withdraw savings from the bank." },
  "withstand": { meaning: "견디다, 저항하다", pos: "v.", phonetic: "/wɪðˈstænd/", example: "Withstand challenges with perseverance." },
  "witness": { meaning: "목격하다; 목격자, 증인", pos: "v./n.", phonetic: "/ˈwɪtnəs/", example: "Witness your own remarkable growth." },
  "wizard": { meaning: "마법사, 마술사; 마법의", pos: "n./a.", phonetic: "/ˈwɪzərd/", example: "Become an English vocabulary wizard!" },
  "woman": { meaning: "여성, 여자 (복수: women)", pos: "n.", phonetic: "/ˈwʊmən/", example: "A wise and kind woman." },
  "wood": { meaning: "나무, 목재, (복수) 숲", pos: "n.", phonetic: "/wʊd/", example: "Build a sturdy table with oak wood." },
  "word": { meaning: "단어, 낱말, 말", pos: "n.", phonetic: "/wɜːrd/", example: "Learn ten new words each day." },
  "work": { meaning: "일하다, 작동하다; 일, 작품", pos: "v./n.", phonetic: "/wɜːrk/", example: "Work hard to achieve your dreams." },
  "world": { meaning: "세계, 세상, 지구", pos: "n.", phonetic: "/wɜːrld/", example: "Travel around the beautiful world." },
  "worship": { meaning: "숭배하다, 예배하다; 숭배", pos: "v./n.", phonetic: "/ˈwɜːrʃɪp/", example: "Worship truth and moral goodness." },
  "worth": { meaning: "가치가 있는; 가치", pos: "a./n.", phonetic: "/wɜːrθ/", example: "This vocabulary dictionary is well worth learning." },
  "worthy": { meaning: "가치 있는, 훌륭한", pos: "a.", phonetic: "/ˈwɜːrði/", example: "A worthy goal of 3,000 words mastery." },
  "wound": { meaning: "상처, 부상; 상처를 입히다", pos: "n./v.", phonetic: "/wuːnd/", example: "Treat physical and emotional wounds." },
  "wrap": { meaning: "싸다, 포장하다; 랩, 포장지", pos: "v./n.", phonetic: "/ræp/", example: "Wrap the birthday present in shiny paper." },
  "write": { meaning: "쓰다, 작성하다, 편지를 쓰다", pos: "v.", phonetic: "/raɪt/", example: "Write new words five times in your notebook." },
  "writer": { meaning: "작가, 글쓴이", pos: "n.", phonetic: "/ˈraɪtər/", example: "The writer wrote an inspiring bestselling book." },
  "wrong": { meaning: "틀린, 잘못된, 그릇된; 잘못", pos: "a./n.", phonetic: "/rɔːŋ/", example: "Review questions answered wrong." }
};

  const STOP_WORDS = new Set([
    'a', 'an', 'the', 'and', 'or', 'but', 'if', 'because', 'as', 'what',
    'which', 'this', 'that', 'these', 'those', 'then', 'so', 'than', 'such',
    'both', 'through', 'about', 'for', 'is', 'are', 'was', 'were', 'be', 'been',
    'being', 'have', 'has', 'had', 'do', 'does', 'did', 'to', 'from', 'in', 'out',
    'on', 'off', 'over', 'under', 'again', 'further', 'then', 'once', 'here',
    'there', 'when', 'where', 'why', 'how', 'all', 'any', 'both', 'each', 'few',
    'more', 'most', 'other', 'some', 'no', 'nor', 'not', 'only', 'own', 'same',
    'too', 'very', 'can', 'will', 'just', 'should', 'now', 'i', 'you', 'he', 'she',
    'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'his',
    'its', 'our', 'their', 'mine', 'yours', 'hers', 'ours', 'theirs', 'by', 'at',
    'with', 'into', 'upon', 'of', 'up', 'down'
  ]);

  // =========================================================================
  // 2. 수능 & 고등학생 필수 랜덤 100 영단어 데이터베이스 (10단어 x 10페이지 = 100단어)
  // =========================================================================
  const RANDOM_100_WORDS = [
    // Page 1 (01 ~ 10)
    { id: 'w_001', num: 1, word: 'adapt', phonetic: '/əˈdæpt/', pos: 'v.', meaning: '적응하다, 맞추다, 각색하다', example: 'It takes time to adapt to a new school environment.', exampleKo: '새로운 학교 환경에 적응하는 데는 시간이 걸린다.', synonyms: ['adjust', 'accommodate', 'conform'], koreanTip: 'ad(~에) + apt(맞추다)에서 유래. 새로운 환경에 맞춰 스스로를 변화시킬 때 씁니다.' },
    { id: 'w_002', num: 2, word: 'perspective', phonetic: '/pərˈspektɪv/', pos: 'n.', meaning: '관점, 시각, 원근법', example: 'Listening to different opinions broadens your perspective.', exampleKo: '다양한 의견을 경청하는 것은 시각을 넓혀준다.', synonyms: ['viewpoint', 'outlook', 'standpoint'], koreanTip: 'per(통하여) + spect(보다)의 결합. 사물을 바라보는 시각과 프레임을 의미합니다.' },
    { id: 'w_003', num: 3, word: 'potential', phonetic: '/pəˈtenʃl/', pos: 'n./a.', meaning: '잠재력, 가능성; 잠재적인', example: 'Every student possesses unlimited creative potential.', exampleKo: '모든 학생은 무한한 창의적 잠재력을 지니고 있다.', synonyms: ['capability', 'capacity', 'possibility'], koreanTip: '아직 겉으로 드러나지 않았으나 내면에 숨어 있는 발전 가능성을 나타냅니다.' },
    { id: 'w_004', num: 4, word: 'overcome', phonetic: '/ˌoʊvərˈkʌm/', pos: 'v.', meaning: '극복하다, 이겨내다', example: 'She overcame her fear of public speaking through daily practice.', exampleKo: '그녀는 매일의 연습을 통해 대중 연설에 대한 두려움을 극복했다.', synonyms: ['conquer', 'surmount', 'defeat'], koreanTip: 'over(위로) + come(오다)로 난관이나 역경을 뛰어넘어 승리하는 뉘앙스입니다.' },
    { id: 'w_005', num: 5, word: 'collaborate', phonetic: '/kəˈlæbəreɪt/', pos: 'v.', meaning: '협력하다, 공동 작업하다', example: 'Scientists from diverse fields collaborated on the vaccine project.', exampleKo: '다양한 분야의 과학자들이 백신 프로젝트를 위해 공동으로 협력했다.', synonyms: ['cooperate', 'team up', 'work together'], koreanTip: 'col(함께) + labor(일하다). 단순 조력보다 동등한 입장에서 목표를 함께 달성하는 협업입니다.' },
    { id: 'w_006', num: 6, word: 'crucial', phonetic: '/ˈkruːʃl/', pos: 'a.', meaning: '중대한, 결정적인, 핵심적인', example: 'Consistent time management is crucial for academic success.', exampleKo: '꾸준한 시간 관리는 학업적 성공을 위해 결정적이다.', synonyms: ['critical', 'pivotal', 'essential'], koreanTip: '라틴어 crux(갈림길/십자가)에서 유래. 성패를 판가름할 정도로 극히 중요한 요소입니다.' },
    { id: 'w_007', num: 7, word: 'establish', phonetic: '/ɪˈstæblɪʃ/', pos: 'v.', meaning: '설립하다, 확립하다, 입증하다', example: 'The researchers established a strong link between sleep and memory.', exampleKo: '연구자들은 수면과 기억력 사이의 강력한 연관성을 입증했다.', synonyms: ['found', 'set up', 'determine'], koreanTip: '제도, 원칙, 사실성을 굳건하게 세워 공인받게 만들 때 쓰입니다.' },
    { id: 'w_008', num: 8, word: 'attitude', phonetic: '/ˈætɪtuːd/', pos: 'n.', meaning: '태도, 자세, 마음가짐', example: 'A positive attitude helps us navigate difficult life transitions.', exampleKo: '긍정적인 태도는 삶의 어려운 전환기를 헤쳐 나가는 데 도움을 준다.', synonyms: ['mindset', 'approach', 'disposition'], koreanTip: '특정 사물이나 사람, 상황을 대할 때 드러나는 지속적인 심리적 자세입니다.' },
    { id: 'w_009', num: 9, word: 'resilience', phonetic: '/rɪˈzɪliəns/', pos: 'n.', meaning: '회복탄력성, 복원력', example: 'Psychological resilience allows people to recover quickly from setbacks.', exampleKo: '심리적 회복탄력성은 사람들이 좌절로부터 신속하게 회복하도록 해준다.', synonyms: ['toughness', 'elasticity', 'adaptability'], koreanTip: '실패나 충격을 겪어도 원래의 긍정적 상태로 다시 튀어 오르는 마음의 힘입니다.' },
    { id: 'w_010', num: 10, word: 'persevere', phonetic: '/ˌpɜːrsəˈvɪr/', pos: 'v.', meaning: '끈기 있게 버티다, 굴하지 않다', example: 'Despite numerous failures, the inventor persevered until he succeeded.', exampleKo: '수많은 실패에도 불구하고, 그 발명가는 성공할 때까지 끈기 있게 지속했다.', synonyms: ['persist', 'endure', 'carry on'], koreanTip: '어려움과 장애물 속에서도 꺾이지 않고 끝까지 밀고 나가는 태도입니다.' },

    // Page 2 (11 ~ 20)
    { id: 'w_011', num: 11, word: 'inspire', phonetic: '/ɪnˈspaɪər/', pos: 'v.', meaning: '영감을 주다, 고무하다', example: 'Her heroic actions inspired thousands of young activists.', exampleKo: '그녀의 영웅적인 행동은 수천 명의 젊은 활동가들에게 영감을 주었다.', synonyms: ['motivate', 'encourage', 'stimulate'], koreanTip: 'in(안으로) + spire(숨을 불어넣다). 마음속에 열정과 창의적 생각을 불어넣는 것입니다.' },
    { id: 'w_012', num: 12, word: 'dedication', phonetic: '/ˌdedɪˈkeɪʃn/', pos: 'n.', meaning: '헌신, 전념, 몰두', example: 'His dedication to teaching earned him great respect from students.', exampleKo: '가르침에 대한 그의 헌신은 학생들로부터 깊은 존경을 받았다.', synonyms: ['commitment', 'devotion', 'allegiance'], koreanTip: '개인적 시간과 노력을 온전히 바쳐 특정 과업에 바치는 정성입니다.' },
    { id: 'w_013', num: 13, word: 'motivate', phonetic: '/ˈmoʊtɪveɪt/', pos: 'v.', meaning: '동기를 부여하다, 행동하게 하다', example: 'Clear, attainable goals motivate students to study consistently.', exampleKo: '명확하고 달성 가능한 목표는 학생들이 꾸준히 공부하도록 동기를 부여한다.', synonyms: ['prompt', 'drive', 'impel'], koreanTip: '사람의 마음속에 특정한 목표를 이루고자 하는 내적 추진력을 제공하는 것입니다.' },
    { id: 'w_014', num: 14, word: 'innovate', phonetic: '/ˈɪnəveɪt/', pos: 'v.', meaning: '혁신하다, 쇄신하다', example: 'Companies must continually innovate to stay competitive in the market.', exampleKo: '기업들은 시장에서 경쟁력을 유지하기 위해 끊임없이 혁신해야 한다.', synonyms: ['revolutionize', 'modernize', 'transform'], koreanTip: 'in(안으로) + nov(새로운). 기존의 틀을 깨고 완전히 새로운 방식을 도입하는 것입니다.' },
    { id: 'w_015', num: 15, word: 'transform', phonetic: '/trænsˈfɔːrm/', pos: 'v.', meaning: '변형시키다, 완전히 탈바꿈하다', example: 'Digital technology has transformed how we communicate with each other.', exampleKo: '디지털 기술은 우리가 서로 소통하는 방식을 완전히 바꾸어 놓았다.', synonyms: ['convert', 'metamorphose', 'alter'], koreanTip: 'trans(가로질러) + form(형태). 본질과 성질까지 완전히 새로운 차원으로 바꾸는 것입니다.' },
    { id: 'w_016', num: 16, word: 'enhance', phonetic: '/ɪnˈhæns/', pos: 'v.', meaning: '향상시키다, 높이다, 강화하다', example: 'Regular aerobic exercise enhances both physical and mental health.', exampleKo: '규칙적인 유산소 운동은 신체적 건강과 정신적 건강을 모두 향상시킨다.', synonyms: ['improve', 'boost', 'augment'], koreanTip: '이미 존재하는 가치, 능력, 질을 한 단계 더 높은 수준으로 끌어올릴 때 씁니다.' },
    { id: 'w_017', num: 17, word: 'acknowledge', phonetic: '/əkˈnɑːlɪdʒ/', pos: 'v.', meaning: '인정하다, 받아들이다, 감사를 표하다', example: 'The author acknowledged the assistance of her editorial team.', exampleKo: '저자는 편집 팀이 도와준 공로를 인정하고 감사를 표했다.', synonyms: ['admit', 'recognize', 'concede'], koreanTip: '사실, 존재, 공로를 명백하게 공식적으로 인정하는 태도입니다.' },
    { id: 'w_018', num: 18, word: 'acquire', phonetic: '/əˈkwaɪər/', pos: 'v.', meaning: '습득하다, 획득하다, 얻다', example: 'Children acquire language naturally through immersion and interaction.', exampleKo: '아이들은 몰입과 상호작용을 통해 자연스럽게 언어를 습득한다.', synonyms: ['gain', 'obtain', 'attain'], koreanTip: '지식이나 언어, 기술을 시간과 노력을 들여 내 것으로 체득할 때 쓰입니다.' },
    { id: 'w_019', num: 19, word: 'diverse', phonetic: '/daɪˈvɜːrs/', pos: 'a.', meaning: '다양한, 여러 가지의, 상이한', example: 'A healthy ecosystem relies on diverse species interacting harmoniously.', exampleKo: '건강한 생태계는 조화롭게 상호작용하는 다양한 종들에 의존한다.', synonyms: ['varied', 'heterogeneous', 'assorted'], koreanTip: '서로 다른 특징과 배경을 가진 개체들이 공존하는 다양성을 뜻합니다.' },
    { id: 'w_020', num: 20, word: 'genuine', phonetic: '/ˈdʒenjuɪn/', pos: 'a.', meaning: '진짜의, 진실한, 순수한', example: 'She showed genuine empathy for the victims of the disaster.', exampleKo: '그녀는 재난 피해자들에게 진심 어린 공감을 보여주었다.', synonyms: ['authentic', 'sincere', 'real'], koreanTip: '가짜나 위선이 섞이지 않은 진품 또는 진실함을 뜻합니다.' },

    // Page 3 (21 ~ 30)
    { id: 'w_021', num: 21, word: 'comprehensive', phonetic: '/ˌkɑːmprɪˈhensɪv/', pos: 'a.', meaning: '종합적인, 포괄적인', example: 'The textbook provides a comprehensive overview of modern economics.', exampleKo: '그 교과서는 현대 경제학에 대한 종합적인 개요를 제공한다.', synonyms: ['thorough', 'all-inclusive', 'exhaustive'], koreanTip: '빠진 부분 없이 모든 세부 사항과 측면을 빠짐없이 아우르는 상태입니다.' },
    { id: 'w_022', num: 22, word: 'allocate', phonetic: '/ˈæləkeɪt/', pos: 'v.', meaning: '할당하다, 배분하다', example: 'The government allocated extra funds for renewable energy research.', exampleKo: '정부는 재생 가능 에너지 연구를 위해 추가 기금을 배분했다.', synonyms: ['assign', 'distribute', 'apportion'], koreanTip: '제한된 자원을 목적에 맞게 공식적으로 나누어 주는 행위입니다.' },
    { id: 'w_023', num: 23, word: 'sustain', phonetic: '/səˈsteɪn/', pos: 'v.', meaning: '유지하다, 지속시키다, 지탱하다', example: 'Human civilization cannot sustain current rates of resource consumption.', exampleKo: '인류 문명은 현재와 같은 자원 소비율을 지속할 수 없다.', synonyms: ['maintain', 'preserve', 'uphold'], koreanTip: '아래에서 받쳐주어 무너지지 않고 장기간 상태나 생명을 유지하게 만드는 것입니다.' },
    { id: 'w_024', num: 24, word: 'contribute', phonetic: '/kənˈtrɪbjuːt/', pos: 'v.', meaning: '기여하다, 공헌하다, 원인이 되다', example: 'Excessive stress often contributes to sleep disorders.', exampleKo: '지나친 스트레스는 흔히 수면 장애의 원인이 된다.', synonyms: ['donate', 'conduce', 'add to'], koreanTip: 'contribute to 형태로 쓰여 긍정적 기여뿐 아니라 부정적 원인이 될 때도 쓰입니다.' },
    { id: 'w_025', num: 25, word: 'evaluate', phonetic: '/ɪˈvæljueɪt/', pos: 'v.', meaning: '평가하다, 감정하다', example: 'Teachers evaluate students based on both exams and participation.', exampleKo: '교사들은 시험과 참여도를 모두 바탕으로 학생들을 평가한다.', synonyms: ['assess', 'appraise', 'gauge'], koreanTip: 'e(밖으로) + value(가치). 가치나 성과를 객관적으로 측정하고 판단하는 것입니다.' },
    { id: 'w_026', num: 26, word: 'perceive', phonetic: '/pərˈsiːv/', pos: 'v.', meaning: '인지하다, 감지하다, (~로) 여기다', example: 'How we perceive risks often depends on our past experiences.', exampleKo: '우리가 위험을 어떻게 인지하는가는 과거 경험에 달려 있다.', synonyms: ['detect', 'discern', 'regard'], koreanTip: '오감을 통해 자극을 받아들이거나 마음속으로 특정 의미를 해석하는 과정입니다.' },
    { id: 'w_027', num: 27, word: 'illustrate', phonetic: '/ˈɪləstreɪt/', pos: 'v.', meaning: '명확히 설명하다, 실례를 들다', example: 'This graph clearly illustrates the sharp increase in temperatures.', exampleKo: '이 그래프는 기온의 급격한 상승을 명확하게 보여준다.', synonyms: ['demonstrate', 'exemplify', 'clarify'], koreanTip: '추상적인 개념을 구체적인 예시나 도표를 통해 눈에 보이듯 보여주는 것입니다.' },
    { id: 'w_028', num: 28, word: 'hypothesis', phonetic: '/haɪˈpɑːθəsɪs/', pos: 'n.', meaning: '가설, 가정', example: 'The experiment was carefully designed to test the hypothesis.', exampleKo: '그 실험은 가설을 검증하기 위해 세심하게 설계되었다.', synonyms: ['theory', 'assumption', 'proposition'], koreanTip: 'hypo(아래) + thesis(정립). 검증되기 전 잠정적으로 세운 논리적 가정입니다.' },
    { id: 'w_029', num: 29, word: 'consequence', phonetic: '/ˈkɑːnsəkwens/', pos: 'n.', meaning: '결과, 영향, 중요성', example: 'Deforestation brings severe ecological consequences to wildlife.', exampleKo: '삼림 벌채는 야생동물에게 심각한 생태학적 결과를 초래한다.', synonyms: ['outcome', 'aftermath', 'result'], koreanTip: '어떤 행동이나 선택에 필연적으로 뒤따르는 파급 효과나 결과입니다.' },
    { id: 'w_030', num: 30, word: 'contradict', phonetic: '/ˌkɑːntrəˈdɪkt/', pos: 'v.', meaning: '모순되다, 반박하다', example: 'The latest experimental data directly contradict previous findings.', exampleKo: '최근의 실험 데이터는 이전 연구 결과와 직접적으로 모순된다.', synonyms: ['refute', 'counter', 'dispute'], koreanTip: 'contra(반대로) + dict(말하다). 주장이나 사실이 서로 앞뒤가 맞지 않고 충돌하는 것입니다.' },

    // Page 4 (31 ~ 40)
    { id: 'w_031', num: 31, word: 'attribute', phonetic: '/əˈtrɪbjuːt/', pos: 'v./n.', meaning: '~의 탓/덕분으로 돌리다; 속성, 자질', example: 'He attributed his success to persistent practice and guidance.', exampleKo: '그는 자신의 성공을 끈기 있는 연습과 가르침 덕분으로 돌렸다.', synonyms: ['ascribe', 'credit', 'trait'], koreanTip: 'attribute A to B(A의 원인을 B로 돌리다) 패턴은 수능 독해의 절대적 빈출 구문입니다.' },
    { id: 'w_032', num: 32, word: 'imply', phonetic: '/ɪmˈplaɪ/', pos: 'v.', meaning: '암시하다, 넌지시 내비치다', example: 'His silence implied tacit agreement with the committee proposal.', exampleKo: '그의 침묵은 위원회의 제안에 대한 암묵적 동의를 내포했다.', synonyms: ['suggest', 'hint', 'insinuate'], koreanTip: '직접 말하지 않고 문맥 속에 의미를 숨겨두는 것으로 추론 문제의 핵심 단어입니다.' },
    { id: 'w_033', num: 33, word: 'diminish', phonetic: '/dɪˈmɪnɪʃ/', pos: 'v.', meaning: '줄어들다, 축소하다, 폄하하다', example: 'Economic hardship did not diminish their passion for social justice.', exampleKo: '경제적 곤경도 사회 정의를 향한 그들의 열정을 줄어들게 하지 못했다.', synonyms: ['decrease', 'lessen', 'dwindle'], koreanTip: '수량뿐 아니라 명성, 권위, 영향력이 점차 깎여 줄어드는 것을 묘사합니다.' },
    { id: 'w_034', num: 34, word: 'coherent', phonetic: '/koʊˈhɪrənt/', pos: 'a.', meaning: '일관성 있는, 논리정연한', example: 'The essay failed to present a coherent argument on the topic.', exampleKo: '그 에세이는 주제에 대한 조리 있고 일관된 주장을 제시하지 못했다.', synonyms: ['logical', 'consistent', 'articulate'], koreanTip: '문단이나 주장의 구성 요소들이 논리적으로 빈틈없이 서로 착 달라붙어 있는 상태입니다.' },
    { id: 'w_035', num: 35, word: 'distinguish', phonetic: '/dɪˈstɪŋɡwɪʃ/', pos: 'v.', meaning: '구별하다, 분간하다, 차별화하다', example: 'It is critical to distinguish objective facts from personal opinions.', exampleKo: '객관적 사실과 개인적 의견을 구별하는 것은 매우 중요하다.', synonyms: ['differentiate', 'discriminate', 'discern'], koreanTip: 'distinguish A from B(A와 B를 구별하다). 미세한 차이를 분간해 낼 때 씁니다.' },
    { id: 'w_036', num: 36, word: 'fundamental', phonetic: '/ˌfʌndəˈmentl/', pos: 'a./n.', meaning: '근본적인, 핵심적인; 기본 원칙', example: 'Freedom of speech is a fundamental pillar of democratic societies.', exampleKo: '표현의 자유는 민주주의 사회의 근본적인 기둥이다.', synonyms: ['basic', 'elementary', 'underlying'], koreanTip: '건물 기초처럼 모든 논리와 구조의 가장 밑바탕을 이루는 핵심 요소입니다.' },
    { id: 'w_037', num: 37, word: 'derive', phonetic: '/dɪˈraɪv/', pos: 'v.', meaning: '이끌어내다, 유래하다, 비롯되다', example: 'Many modern English words are derived from Latin roots.', exampleKo: '수많은 현대 영어 단어들은 라틴어 어근에서 유래한다.', synonyms: ['obtain', 'originate', 'stem'], koreanTip: 'derive A from B(B로부터 A를 얻다), derive from(유래하다) 패턴으로 자주 쓰입니다.' },
    { id: 'w_038', num: 38, word: 'formulate', phonetic: '/ˈfɔːrmjuleɪt/', pos: 'v.', meaning: '체계적으로 구축하다, 명확히 표현하다', example: 'The committee formulated a long-term strategy to tackle climate change.', exampleKo: '위원회는 기후 변화에 대처하기 위한 장기 전략을 체계적으로 수립했다.', synonyms: ['develop', 'devise', 'frame'], koreanTip: '전략, 계획, 이론 등을 체계적인 공식처럼 빈틈없이 구축하는 것입니다.' },
    { id: 'w_039', num: 39, word: 'variable', phonetic: '/ˈveriəbl/', pos: 'n./a.', meaning: '변수; 변하기 쉬운, 가변적인', example: 'Temperature was the main independent variable in the experiment.', exampleKo: '온도는 실험에서 주요 독립 변수였다.', synonyms: ['factor', 'parameter', 'fluctuating'], koreanTip: '과학 연구 지문에서 실험 결과에 영향을 미치는 독립/종속 변수로 필수 등장합니다.' },
    { id: 'w_040', num: 40, word: 'justify', phonetic: '/ˈdʒʌstɪfaɪ/', pos: 'v.', meaning: '정당화하다, 타당한 이유를 대다', example: 'The high cost is justified by its life-saving precision.', exampleKo: '높은 비용은 인명을 구하는 정확성에 의해 타당성이 입증된다.', synonyms: ['validate', 'rationalize', 'vindicate'], koreanTip: 'just(옳은) + ify(만들다). 행동이나 결정이 정당하고 합리적임을 입증하는 것입니다.' },

    // Page 5 (41 ~ 50)
    { id: 'w_041', num: 41, word: 'empirical', phonetic: '/ɪmˈpɪrɪkl/', pos: 'a.', meaning: '경험적인, 실증적인', example: 'Empirical evidence is required before any scientific claim is accepted.', exampleKo: '어떤 과학적 주장이 수용되기 전에는 실증적인 증거가 요구된다.', synonyms: ['observational', 'experimental', 'factual'], koreanTip: '단순한 이론이 아닌, 실제 관찰과 실험 데이터를 바탕으로 증명할 수 있는 상태입니다.' },
    { id: 'w_042', num: 42, word: 'reinforce', phonetic: '/ˌriːɪnˈfɔːrs/', pos: 'v.', meaning: '강화하다, 보강하다', example: 'Positive feedback reinforces good habits and student confidence.', exampleKo: '긍정적인 피드백은 좋은 습관을 강화하고 학생들의 자신감을 북돋운다.', synonyms: ['strengthen', 'bolster', 'fortify'], koreanTip: 're(다시) + in + force(힘). 주장이나 신념, 구조물에 힘을 더해 단단하게 만드는 것입니다.' },
    { id: 'w_043', num: 43, word: 'constrain', phonetic: '/kənˈstreɪn/', pos: 'v.', meaning: '제한하다, 억제하다, 제약하다', example: 'Budget limitations severely constrain the scope of the project.', exampleKo: '예산의 한계는 프로젝트의 범위를 심각하게 제약한다.', synonyms: ['restrict', 'limit', 'curb'], koreanTip: '규칙이나 물리적 한계로 인해 자유로운 활동을 속박하고 통제하는 것입니다.' },
    { id: 'w_044', num: 44, word: 'emphasize', phonetic: '/ˈemfəsaɪz/', pos: 'v.', meaning: '강조하다, 부각하다', example: 'The professor emphasized the necessity of critical thinking.', exampleKo: '교수는 비판적 사고의 필요성을 강조했다.', synonyms: ['highlight', 'stress', 'accentuate'], koreanTip: '필자가 자신의 중심 생각을 힘주어 말할 때 사용하는 대표적 주제문 시그널입니다.' },
    { id: 'w_045', num: 45, word: 'prejudice', phonetic: '/ˈpredʒədɪs/', pos: 'n./v.', meaning: '편견, 선입견', example: 'Education is the best tool to eliminate racial prejudice.', exampleKo: '교육은 인종적 편견을 없애기 위한 최고의 도구이다.', synonyms: ['bias', 'preconception', 'bigotry'], koreanTip: 'pre(미리) + judge(판단하다). 사전에 비합리적으로 내린 왜곡된 생각입니다.' },
    { id: 'w_046', num: 46, word: 'conform', phonetic: '/kənˈfɔːrm/', pos: 'v.', meaning: '따르다, 순응하다, 일치하다', example: 'Teenagers feel pressure to conform to peer expectations.', exampleKo: '십 대들은 또래의 기대에 순응해야 한다는 압박을 느낀다.', synonyms: ['comply', 'adhere', 'obey'], koreanTip: 'con(함께) + form(형태). 집단의 기준이나 규범에 맞추어 행동을 맞추는 것입니다.' },
    { id: 'w_047', num: 47, word: 'cognitive', phonetic: '/ˈkɑːɡnətɪv/', pos: 'a.', meaning: '인지적인, 인식의', example: 'Puzzles help maintain cognitive agility in older adults.', exampleKo: '퍼즐은 노인들의 인지적 민첩성을 유지하는 데 도움을 준다.', synonyms: ['mental', 'intellectual', 'cerebral'], koreanTip: '뇌의 지각, 기억, 판단 등 정보를 처리하는 지적 과정과 관련된 수능 빈출 어휘입니다.' },
    { id: 'w_048', num: 48, word: 'empathy', phonetic: '/ˈempəθi/', pos: 'n.', meaning: '공감, 감정이입', example: 'Empathy allows us to build meaningful connections across cultures.', exampleKo: '공감은 우리가 문화를 넘어 의미 있는 유대를 형성할 수 있게 해준다.', synonyms: ['compassion', 'sympathy', 'understanding'], koreanTip: '타인의 감정 상태를 자신의 것처럼 깊이 느끼고 이해하는 마음입니다.' },
    { id: 'w_049', num: 49, word: 'susceptible', phonetic: '/səˈseptəbl/', pos: 'a.', meaning: '~에 영향받기 쉬운, 취약한', example: 'Children are especially susceptible to seasonal infections.', exampleKo: '어린아이들은 특히 계절성 감염에 취약하다.', synonyms: ['vulnerable', 'prone', 'sensitive'], koreanTip: 'susceptible to 형태로 쓰여 질병이나 유혹 등에 쉽게 노출되는 취약성입니다.' },
    { id: 'w_050', num: 50, word: 'hierarchy', phonetic: '/ˈhaɪərɑːrki/', pos: 'n.', meaning: '계급, 계층 구조, 위계질서', example: 'The organizational hierarchy of the company became flatter.', exampleKo: '그 회사의 조직 위계질서는 훨씬 더 수평적으로 변했다.', synonyms: ['ranking', 'pecking order', 'gradation'], koreanTip: '권력이나 중요도에 따라 피라미드 형태로 상하 서열이 나뉜 조직 체계입니다.' },

    // Page 6 (51 ~ 60)
    { id: 'w_051', num: 51, word: 'cultivate', phonetic: '/ˈkʌltɪveɪt/', pos: 'v.', meaning: '경작하다; 기르다, 함양하다', example: 'Reading literature cultivates empathy and critical imagination.', exampleKo: '문학을 읽는 것은 공감 능력과 비판적 상상력을 길러준다.', synonyms: ['nurture', 'foster', 'develop'], koreanTip: '밭을 일구듯 시간과 정성을 들여 성품이나 소양을 풍성하게 발전시키는 것입니다.' },
    { id: 'w_052', num: 52, word: 'integrate', phonetic: '/ˈɪntɪɡreɪt/', pos: 'v.', meaning: '통합하다, 융합하다', example: 'The curriculum integrates technology into everyday arts classes.', exampleKo: '새 교육과정은 일상 미술 수업에 기술을 통합했다.', synonyms: ['combine', 'merge', 'unify'], koreanTip: '개별적인 부분들을 유기적으로 결합시켜 온전한 하나로 만드는 것입니다.' },
    { id: 'w_053', num: 53, word: 'obsolete', phonetic: '/ˌɑːbsəˈliːt/', pos: 'a.', meaning: '더 이상 쓰이지 않는, 구식의', example: 'Smartphones made standalone digital cameras virtually obsolete.', exampleKo: '스마트폰은 단독 디지털카메라를 사실상 쓸모없는 구식으로 만들었다.', synonyms: ['outdated', 'archaic', 'antiquated'], koreanTip: '신기술이나 새로운 방식의 등장으로 완전히 퇴출되어 버린 상태입니다.' },
    { id: 'w_054', num: 54, word: 'conventional', phonetic: '/kənˈvenʃənl/', pos: 'a.', meaning: '전통적인, 관습적인, 틀에 박힌', example: 'She challenged conventional wisdom by proposing a new hypothesis.', exampleKo: '그녀는 새로운 가설을 제안함으로써 전통적인 통념에 도전했다.', synonyms: ['traditional', 'customary', 'orthodox'], koreanTip: '사회적으로 오래 이어져 내려온 표준적이고 전형적인 방식입니다.' },
    { id: 'w_055', num: 55, word: 'altruism', phonetic: '/ˈæltruɪzəm/', pos: 'n.', meaning: '이타주의, 이타심', example: 'Pure altruism is seen when strangers risk their lives to rescue others.', exampleKo: '순수한 이타주의는 낯선 이들이 타인을 구하기 위해 목숨을 걸 때 목격된다.', synonyms: ['selflessness', 'benevolence', 'philanthropy'], koreanTip: 'altru(다른 사람) + ism. 자신의 이익을 계산하지 않고 타인을 돕는 행동입니다.' },
    { id: 'w_056', num: 56, word: 'vulnerable', phonetic: '/ˈvʌlnərəbl/', pos: 'a.', meaning: '취약한, 상처받기 쉬운', example: 'Coastal communities are highly vulnerable to rising sea levels.', exampleKo: '해안가 지역사회는 해수면 상승에 매우 취약하다.', synonyms: ['susceptible', 'defenseless', 'exposed'], koreanTip: '신체적 부상이나 환경적 위기에 방어막 없이 노출된 상태를 나타냅니다.' },
    { id: 'w_057', num: 57, word: 'compromise', phonetic: '/ˈkɑːmprəmaɪz/', pos: 'n./v.', meaning: '타협, 절충; 훼손하다', example: 'Never compromise your ethical standards for short-term gains.', exampleKo: '단기적 이익을 위해 결코 윤리적 기준을 훼손(타협)하지 말라.', synonyms: ['concession', 'settlement', 'undermine'], koreanTip: '합의/절충 뜻 외에 수능 고난도에서 원칙이나 신용을 위태롭게 훼손할 때 씁니다.' },
    { id: 'w_058', num: 58, word: 'explicit', phonetic: '/ɪkˈsplɪsɪt/', pos: 'a.', meaning: '명백한, 분명한, 노골적인', example: 'The contract contains explicit guidelines on copyright ownership.', exampleKo: '그 계약서는 저작권 소유권에 대한 명백한 지침을 담고 있다.', synonyms: ['clear', 'unambiguous', 'direct'], koreanTip: '돌려 말하지 않고 겉으로 명확하게 드러나 있어 오해의 여지가 없는 상태입니다.' },
    { id: 'w_059', num: 59, word: 'implicit', phonetic: '/ɪmˈplɪsɪt/', pos: 'a.', meaning: '암묵적인, 내포된, 은연중의', example: 'There was an implicit agreement that meetings start promptly.', exampleKo: '회의는 정시에 시작한다는 암묵적인 합의가 있었다.', synonyms: ['implied', 'tacit', 'unspoken'], koreanTip: '겉으로 직접 표현되지는 않았지만 정황상 속에 깔려 있는 뉘앙스입니다.' },
    { id: 'w_060', num: 60, word: 'manipulate', phonetic: '/məˈnɪpjuleɪt/', pos: 'v.', meaning: '교묘하게 조작하다, 다루다', example: 'The politician tried to manipulate public sentiment through fake news.', exampleKo: '그 정치인은 가짜 뉴스를 통해 대중 정서를 교묘하게 조작하려 했다.', synonyms: ['control', 'influence', 'engineer'], koreanTip: '손으로 도구를 다루는 뜻에서 확장되어 정보나 여론을 왜곡 조작할 때 쓰입니다.' },

    // Page 7 (61 ~ 70)
    { id: 'w_061', num: 61, word: 'suppress', phonetic: '/səˈpres/', pos: 'v.', meaning: '억누르다, 참다, 진압하다', example: 'She tried hard to suppress her anger during the heated debate.', exampleKo: '그녀는 열띤 토론 중에 분노를 억누르려고 몹시 애썼다.', synonyms: ['restrain', 'quell', 'stifle'], koreanTip: 'sub(아래로) + press(누르다). 감정이나 반란이 튀어나오지 못하게 억압하는 것입니다.' },
    { id: 'w_062', num: 62, word: 'bias', phonetic: '/ˈbaɪəs/', pos: 'n./v.', meaning: '편향, 선입견', example: 'Algorithms can inherit cultural biases present in training data.', exampleKo: '알고리즘은 훈련 데이터에 존재하는 문화적 편향을 그대로 물려받을 수 있다.', synonyms: ['prejudice', 'partiality', 'slant'], koreanTip: '인지과학 지문에서 객관적 판단을 왜곡하는 확증 편향 등으로 매우 빈출됩니다.' },
    { id: 'w_063', num: 63, word: 'profound', phonetic: '/prəˈfaʊnd/', pos: 'a.', meaning: '깊은, 심오한, 엄청난', example: 'The discovery of antibiotics had a profound impact on life expectancy.', exampleKo: '항생제의 발견은 인류의 기대수명에 심오한 영향을 미쳤다.', synonyms: ['deep', 'intense', 'far-reaching'], koreanTip: '바닥을 알 수 없을 정도로 깊은 철학적 통찰이나 지대한 영향력을 묘사합니다.' },
    { id: 'w_064', num: 64, word: 'reconcile', phonetic: '/ˈrekənsaɪl/', pos: 'v.', meaning: '화해시키다, 조화시키다', example: 'It is difficult to reconcile industrial expansion with conservation.', exampleKo: '산업 확장과 환경 보존을 조화시키는 것은 어려운 일이다.', synonyms: ['harmonize', 'resolve', 'settle'], koreanTip: '대립하거나 모순되는 두 가지 가치를 균형 있게 양립시키는 것입니다.' },
    { id: 'w_065', num: 65, word: 'unprecedented', phonetic: '/ʌnˈpresɪdentɪd/', pos: 'a.', meaning: '전례 없는, 유례없는', example: 'The economy experienced an unprecedented crisis during the pandemic.', exampleKo: '경제는 팬데믹 기간 동안 전례 없는 위기를 겪었다.', synonyms: ['unmatched', 'unparalleled', 'novel'], koreanTip: 'un(아닌) + precedent(선례). 역사상 한 번도 일어난 적 없는 파격적 사건입니다.' },
    { id: 'w_066', num: 66, word: 'consensus', phonetic: '/kənˈsensəs/', pos: 'n.', meaning: '의견 일치, 합의', example: 'There is a broad scientific consensus that human activities cause warming.', exampleKo: '인간 활동이 온난화를 유발한다는 데 광범위한 과학적 합의가 존재한다.', synonyms: ['agreement', 'harmony', 'unanimity'], koreanTip: 'con(함께) + sens(느끼다). 집단 구성원 대다수가 공통으로 동의한 합의점입니다.' },
    { id: 'w_067', num: 67, word: 'ambiguity', phonetic: '/ˌæmbɪˈɡjuːəti/', pos: 'n.', meaning: '모호성, 다의성, 불명확함', example: 'Poetic language embraces ambiguity to enrich artistic interpretation.', exampleKo: '시적 언어는 예술적 해석을 풍부하게 하기 위해 모호성을 포용한다.', synonyms: ['vagueness', 'obscurity', 'uncertainty'], koreanTip: '둘 이상의 의미로 해석될 여지가 있어 한 가지로 규정하기 어려운 상태입니다.' },
    { id: 'w_068', num: 68, word: 'ubiquitous', phonetic: '/juːˈbɪkwɪtəs/', pos: 'a.', meaning: '어디에나 존재하는, 도처에 널린', example: 'Smartphones have become ubiquitous companions in modern life.', exampleKo: '스마트폰은 현대 생활에서 어디에나 존재하는 동반자가 되었다.', synonyms: ['omnipresent', 'pervasive', 'universal'], koreanTip: '주변 어디를 가도 흔하게 마주칠 수 있는 편재성을 의미합니다.' },
    { id: 'w_069', num: 69, word: 'paradox', phonetic: '/ˈpærədɑːks/', pos: 'n.', meaning: '역설, 모순된 상황', example: 'The paradox of choice explains why more options can lead to less satisfaction.', exampleKo: '선택의 역설은 왜 더 많은 선택지가 더 적은 만족감으로 이어지는지 설명한다.', synonyms: ['contradiction', 'anomaly', 'irony'], koreanTip: '겉보기엔 모순 같지만 깊이 파고들면 그 속에 중요한 진실을 담고 있는 상황입니다.' },
    { id: 'w_070', num: 70, word: 'exacerbate', phonetic: '/ɪɡˈzæsərbeɪt/', pos: 'v.', meaning: '악화시키다, 가중하다', example: 'Spreading unverified rumors will only exacerbate social anxiety.', exampleKo: '확인되지 않은 소문을 퍼뜨리는 것은 사회적 불안을 가중시킬 뿐이다.', synonyms: ['worsen', 'aggravate', 'intensify'], koreanTip: '이미 나쁜 상황이나 갈등에 기름을 부어 더욱 극심하게 악화시키는 것입니다.' },

    // Page 8 (71 ~ 80)
    { id: 'w_071', num: 71, word: 'volatile', phonetic: '/ˈvɑːlətl/', pos: 'a.', meaning: '변덕스러운, 불안정한, 휘발성의', example: 'Oil prices remained extremely volatile due to geopolitical instability.', exampleKo: '지정학적 불안정성으로 인해 유가는 극도로 불안정하게 요동쳤다.', synonyms: ['unstable', 'erratic', 'capricious'], koreanTip: '금융 시장이나 정세가 순식간에 요동치며 예측할 수 없이 변하는 상태입니다.' },
    { id: 'w_072', num: 72, word: 'intricate', phonetic: '/ˈɪntrɪkət/', pos: 'a.', meaning: '복잡한, 정교하게 얽힌', example: 'The human brain consists of an intricate neural network.', exampleKo: '인간의 뇌는 정교하게 얽힌 신경망으로 구성되어 있다.', synonyms: ['complex', 'elaborate', 'complicated'], koreanTip: '논리망이나 기계 부품이 매우 미세하고 정교하게 얽혀 있는 모습입니다.' },
    { id: 'w_073', num: 73, word: 'mitigate', phonetic: '/ˈmɪtɪɡeɪt/', pos: 'v.', meaning: '완화하다, 경감시키다', example: 'Planting urban trees helps mitigate the heat island effect.', exampleKo: '도시 나무를 심는 것은 열섬 효과를 완화하는 데 도움을 준다.', synonyms: ['alleviate', 'reduce', 'lessen'], koreanTip: '고통이나 환경오염, 위험 등의 강도를 덜어 가볍게 만들어주는 것입니다.' },
    { id: 'w_074', num: 74, word: 'ephemeral', phonetic: '/ɪˈfemərəl/', pos: 'a.', meaning: '덧없는, 일시적인, 순식간의', example: 'Social media fame is often fleeting and ephemeral.', exampleKo: '소셜 미디어의 인기는 종종 덧없고 일시적이다.', synonyms: ['transient', 'fleeting', 'short-lived'], koreanTip: '하루살이처럼 짧은 순간 반짝하고 사라지는 허무함을 뜻합니다.' },
    { id: 'w_075', num: 75, word: 'scrutinize', phonetic: '/ˈskruːtənaɪz/', pos: 'v.', meaning: '면밀히 조사하다, 철저히 검토하다', example: 'Scientists scrutinize experimental anomalies with great care.', exampleKo: '과학자들은 실험상의 이례적 현상을 세심하게 면밀히 조사한다.', synonyms: ['examine', 'inspect', 'probe'], koreanTip: '돋보기를 대고 구석구석 꼼꼼하게 살피는 정밀 검사입니다.' },
    { id: 'w_076', num: 76, word: 'meticulous', phonetic: '/məˈtɪkjələs/', pos: 'a.', meaning: '꼼꼼한, 세심한, 완벽주의적인', example: 'Restoring ancient manuscripts requires meticulous precision.', exampleKo: '고대 필사본을 복원하는 데는 세심한 정밀성이 요구된다.', synonyms: ['thorough', 'punctilious', 'diligent'], koreanTip: '작은 티끌 하나 놓치지 않고 완벽을 기하는 성격이나 작업입니다.' },
    { id: 'w_077', num: 77, word: 'spontaneous', phonetic: '/spɑːnˈteɪniəs/', pos: 'a.', meaning: '자발적인, 즉흥적인', example: 'A spontaneous round of applause erupted from the audience.', exampleKo: '관객들로부터 자발적인 박수갈채가 터져 나왔다.', synonyms: ['impromptu', 'unplanned', 'instinctive'], koreanTip: '외부 강요 없이 내면에서 자연스럽게 터져 나오는 행동입니다.' },
    { id: 'w_078', num: 78, word: 'indispensable', phonetic: '/ˌɪndɪˈspensəbl/', pos: 'a.', meaning: '없어서는 안 될, 필수 불가결한', example: 'Critical thinking is indispensable for intelligent citizenship.', exampleKo: '비판적 사고는 지성 있는 시민의식을 위해 없어서는 안 될 필수 요소이다.', synonyms: ['essential', 'vital', 'imperative'], koreanTip: 'in(없어서는) + dispense(없앨 수 없는) 결정적인 존재입니다.' },
    { id: 'w_079', num: 79, word: 'intrinsic', phonetic: '/ɪnˈtrɪnzɪk/', pos: 'a.', meaning: '고유한, 본질적인, 내재적인', example: 'Curiosity is an intrinsic motivator for human learning.', exampleKo: '호기심은 인간 학습의 내재적인 동기 요인이다.', synonyms: ['inherent', 'innate', 'inborn'], koreanTip: '외부 보상과 무관하게 대상 자체에 내재되어 있는 본질적 속성입니다.' },
    { id: 'w_080', num: 80, word: 'pragmatic', phonetic: '/præɡˈmætɪk/', pos: 'a.', meaning: '실용적인, 실제적인', example: 'We need a pragmatic strategy rather than theoretical idealism.', exampleKo: '우리는 이론적 이상주의보다는 실용적인 전략이 필요하다.', synonyms: ['practical', 'realistic', 'sensible'], koreanTip: '탁상공론이 아닌 현장에서 실제로 통하는 현실적인 접근법입니다.' },

    // Page 9 (81 ~ 90)
    { id: 'w_081', num: 81, word: 'prevalent', phonetic: '/ˈprevələnt/', pos: 'a.', meaning: '만연한, 널리 퍼진', example: 'Depression has become increasingly prevalent in modern cities.', exampleKo: '우울증은 현대 도시에서 점점 더 만연해졌다.', synonyms: ['widespread', 'dominant', 'rampant'], koreanTip: '특정 현상이나 질병, 유행이 사회 전체에 널리 퍼져 있는 상태입니다.' },
    { id: 'w_082', num: 82, word: 'inevitable', phonetic: '/ɪnˈevɪtəbl/', pos: 'a.', meaning: '피할 수 없는, 불가피한', example: 'Change is an inevitable reality of our technological age.', exampleKo: '변화는 기술 시대의 피할 수 없는 현실이다.', synonyms: ['unavoidable', 'inescapable', 'fated'], koreanTip: '아무리 막으려 해도 반드시 일어날 수밖에 없는 필연입니다.' },
    { id: 'w_083', num: 83, word: 'paradigm', phonetic: '/ˈpærədaɪm/', pos: 'n.', meaning: '패러다임, 전형적 사고의 틀', example: 'Quantum mechanics caused a major paradigm shift in physics.', exampleKo: '양자역학은 물리학에 중대한 패러다임 전환을 가져왔다.', synonyms: ['framework', 'model', 'pattern'], koreanTip: '한 시대를 지배하는 전체적인 인식과 이론의 근본 틀입니다.' },
    { id: 'w_084', num: 84, word: 'dichotomy', phonetic: '/daɪˈkɑːtəmi/', pos: 'n.', meaning: '이분법, 양분', example: 'The strict dichotomy between body and mind is challenged.', exampleKo: '몸과 마음 사이의 엄격한 이분법은 도전을 받고 있다.', synonyms: ['division', 'split', 'duality'], koreanTip: '중간 지대 없이 두 개의 대립하는 진영으로 딱 가르는 사고방식입니다.' },
    { id: 'w_085', num: 85, word: 'subtle', phonetic: '/ˈsʌtl/', pos: 'a.', meaning: '미묘한, 감지하기 힘든', example: 'There is a subtle nuance between these two synonymous words.', exampleKo: '이 두 유의어 사이에는 미묘한 뉘앙스 차이가 있다.', synonyms: ['delicate', 'elusive', 'nuanced'], koreanTip: '겉으로 확 드러나지 않고 아주 미세하게 숨어 있는 차이입니다.' },
    { id: 'w_086', num: 86, word: 'superficial', phonetic: '/ˌsuːpərˈfɪʃl/', pos: 'a.', meaning: '피상적인, 겉핥기의', example: 'A superficial analysis fails to address the root causes of poverty.', exampleKo: '피상적인 분석은 빈곤의 근본 원인을 다루지 못한다.', synonyms: ['shallow', 'surface-level', 'cursory'], koreanTip: '본질을 꿰뚫지 못하고 껍데기만 대충 훑어보는 상태입니다.' },
    { id: 'w_087', num: 87, word: 'deteriorate', phonetic: '/dɪˈtɪriəreɪt/', pos: 'v.', meaning: '악화되다, 퇴보하다', example: 'Without maintenance, historic monuments deteriorate rapidly.', exampleKo: '유지 관리가 없으면 역사적 기념물은 빠르게 악화된다.', synonyms: ['degrade', 'worsen', 'decline'], koreanTip: '상태나 품질이 시간이 지날수록 점점 나빠지는 모습입니다.' },
    { id: 'w_088', num: 88, word: 'autonomous', phonetic: '/ɔːˈtɑːnəməs/', pos: 'a.', meaning: '자율적인, 자주적인', example: 'Autonomous vehicles rely on sensors and AI algorithms.', exampleKo: '자율주행 차량은 센서와 인공지능 알고리즘에 의존한다.', synonyms: ['independent', 'self-governing', 'free'], koreanTip: '외부의 통제 없이 스스로 판단하여 움직이는 능력입니다.' },
    { id: 'w_089', num: 89, word: 'plausible', phonetic: '/ˈplɔːzəbl/', pos: 'a.', meaning: '그럴듯한, 이치에 맞는', example: 'The detective proposed a plausible explanation for the crime.', exampleKo: '형사는 범죄에 대한 그럴듯하고 설득력 있는 설명을 제시했다.', synonyms: ['believable', 'credible', 'reasonable'], koreanTip: '상식적으로 충분히 신뢰하고 납득할 만한 가능성입니다.' },
    { id: 'w_090', num: 90, word: 'coexist', phonetic: '/ˌkoʊɪɡˈzɪst/', pos: 'v.', meaning: '공존하다, 함께 존재하다', example: 'Tradition and modernity can coexist harmoniously.', exampleKo: '전통과 현대는 조화롭게 공존할 수 있다.', synonyms: ['live together', 'harmonize'], koreanTip: '서로 다른 존재들이 갈등 없이 평화롭게 함께 살아가는 상태입니다.' },

    // Page 10 (91 ~ 100)
    { id: 'w_091', num: 91, word: 'take for granted', phonetic: '/teɪk fər ˈɡræntɪd/', pos: 'idiom', meaning: '~을 당연하게 여기다', example: 'Never take clean water and good health for granted.', exampleKo: '깨끗한 물과 건강을 결코 당연하게 여기지 마라.', synonyms: ['assume', 'undervalue'], koreanTip: '소중한 것의 가치를 잊고 늘 곁에 있을 것이라 착각하는 태도입니다.' },
    { id: 'w_092', num: 92, word: 'come up with', phonetic: '/kʌm ʌp wɪð/', pos: 'idiom', meaning: '~을 생각해내다, 제안하다', example: 'The engineer came up with an ingenious water filter.', exampleKo: '그 공학자는 기발한 정수 필터를 고안해냈다.', synonyms: ['devise', 'invent', 'propose'], koreanTip: '새로운 아이디어나 해결책을 머릿속에서 끄집어내는 표현입니다.' },
    { id: 'w_093', num: 93, word: 'bring about', phonetic: '/brɪŋ əˈbaʊt/', pos: 'idiom', meaning: '~을 초래하다, 야기하다', example: 'Scientific advances brought about dramatic social changes.', exampleKo: '과학의 발전은 극적인 사회 변화를 야기했다.', synonyms: ['cause', 'lead to', 'trigger'], koreanTip: '어떤 결과나 변화가 일어나도록 만드는 핵심 인과 표현입니다.' },
    { id: 'w_094', num: 94, word: 'cope with', phonetic: '/koʊp wɪð/', pos: 'idiom', meaning: '~에 대처하다, 잘 극복하다', example: 'Meditation helps people cope with severe workplace stress.', exampleKo: '명상은 사람들이 극심한 직장 스트레스에 잘 대처하도록 돕는다.', synonyms: ['manage', 'deal with', 'handle'], koreanTip: '어려운 상황이나 스트레스를 지혜롭게 헤쳐 나가는 것입니다.' },
    { id: 'w_095', num: 95, word: 'account for', phonetic: '/əˈkaʊnt fər/', pos: 'idiom', meaning: '~의 비율을 차지하다; 설명하다', example: 'Renewable energy accounts for thirty percent of total output.', exampleKo: '재생에너지는 전체 발전량의 30%를 차지한다.', synonyms: ['comprise', 'make up', 'explain'], koreanTip: '수능 통계/도표 및 설명문에서 가장 빈출되는 다의어 표현입니다.' },
    { id: 'w_096', num: 96, word: 'result in', phonetic: '/rɪˈzʌlt ɪn/', pos: 'idiom', meaning: '~라는 결과를 낳다, 초래하다', example: 'Lack of preparation resulted in unexpected failure.', exampleKo: '준비 부족은 예상치 못한 실패라는 결과를 낳았다.', synonyms: ['lead to', 'culminate in', 'cause'], koreanTip: '원인이 뒤따라 나오는 결과로 귀결될 때 쓰는 필수 숙어입니다.' },
    { id: 'w_097', num: 97, word: 'keep in mind', phonetic: '/kiːp ɪn maɪnd/', pos: 'idiom', meaning: '~을 명심하다, 유념하다', example: 'Keep in mind that quality matters more than speed.', exampleKo: '속도보다 품질이 훨씬 중요하다는 사실을 명심하라.', synonyms: ['remember', 'bear in mind'], koreanTip: '머릿속에 소중히 간직하고 잊지 말아야 할 원칙입니다.' },
    { id: 'w_098', num: 98, word: 'in terms of', phonetic: '/ɪn tɜːrmz əv/', pos: 'idiom', meaning: '~의 관점에서, ~에 관하여', example: 'Evaluate the project in terms of its social impact.', exampleKo: '사회적 영향의 관점에서 그 프로젝트를 평가하라.', synonyms: ['regarding', 'with respect to'], koreanTip: '수능 지문에서 평가 기준이나 관점을 제시할 때 쓰는 핵심 연결어입니다.' },
    { id: 'w_099', num: 99, word: 'on the contrary', phonetic: '/ɑːn ðə ˈkɑːntreri/', pos: 'idiom', meaning: '그와는 반대로, 정반대로', example: 'She is not selfish; on the contrary, she is very generous.', exampleKo: '그녀는 이기적이지 않다. 그와는 반대로 매우 관대하다.', synonyms: ['conversely', 'in contrast'], koreanTip: '앞선 통념이나 부정을 뒤집고 정반대 진실을 강조하는 논리 전환어입니다.' },
    { id: 'w_100', num: 100, word: 'as well as', phonetic: '/æz wel æz/', pos: 'idiom', meaning: '~뿐만 아니라, ~도 또한', example: 'She speaks fluent Spanish as well as French.', exampleKo: '그녀는 프랑스어뿐만 아니라 스페인어도 유창하게 구사한다.', synonyms: ['in addition to', 'besides'], koreanTip: 'B as well as A 구조에서 초점은 B에 맞춰져 있음을 유의해야 합니다.' }
  ];

  const YBM_CURRICULUM_DATA = {
    textbooks: [
      {
        id: 'random_100_core',
        title: '수능 & 고교 필수 랜덤 100 영단어',
        author: '교육부 & 수능 빈출 100선',
        grade: '고교 기본 ~ 수능 1등급 (100단어)',
        color: '#3B82F6',
        units: [
          { unitNumber: 1, title: 'Page 1 (1~10번)', theme: '적응, 시각, 잠재력, 극복, 협업', words: RANDOM_100_WORDS.slice(0, 10) },
          { unitNumber: 2, title: 'Page 2 (11~20번)', theme: '영감, 헌신, 동기부여, 혁신, 향상', words: RANDOM_100_WORDS.slice(10, 20) },
          { unitNumber: 3, title: 'Page 3 (21~30번)', theme: '종합성, 배분, 유지, 기여, 평가', words: RANDOM_100_WORDS.slice(20, 30) },
          { unitNumber: 4, title: 'Page 4 (31~40번)', theme: '귀속, 암시, 일관성, 구별, 근본', words: RANDOM_100_WORDS.slice(30, 40) },
          { unitNumber: 5, title: 'Page 5 (41~50번)', theme: '실증성, 강화, 제약, 순응, 인지', words: RANDOM_100_WORDS.slice(40, 50) },
          { unitNumber: 6, title: 'Page 6 (51~60번)', theme: '함양, 융합, 전통, 이타성, 취약성', words: RANDOM_100_WORDS.slice(50, 60) },
          { unitNumber: 7, title: 'Page 7 (61~70번)', theme: '억제, 편향, 심오함, 조화, 전례', words: RANDOM_100_WORDS.slice(60, 70) },
          { unitNumber: 8, title: 'Page 8 (71~80번)', theme: '불안정, 정교함, 완화, 꼼꼼함, 필수', words: RANDOM_100_WORDS.slice(70, 80) },
          { unitNumber: 9, title: 'Page 9 (81~90번)', theme: '만연, 불가피, 패러다임, 미묘함, 자율', words: RANDOM_100_WORDS.slice(80, 90) },
          { unitNumber: 10, title: 'Page 10 (91~100번)', theme: '당연시, 고안, 초래, 대처, 반대로', words: RANDOM_100_WORDS.slice(90, 100) }
        ]
      }
    ]
  };

  function getAllCurriculumWords() {
    return [...RANDOM_100_WORDS];
  }

  // =========================================================================
  // 3. TTS 음성 재생 서비스
  // =========================================================================
  class TTSService {
    constructor() {
      this.synth = window.speechSynthesis;
      this.voices = [];
      this.rate = 0.9;
      this.pitch = 1.0;
      this.lang = 'en-US';
      this.initVoices();
    }

    initVoices() {
      if (!this.synth) return;
      const updateVoices = () => {
        this.voices = this.synth.getVoices().filter(v => v.lang.startsWith('en'));
      };
      updateVoices();
      if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = updateVoices;
      }
    }

    setRate(rate) { this.rate = Math.max(0.5, Math.min(1.5, rate)); }
    setLang(lang) { this.lang = lang; }

    speak(text, onEnd = null) {
      if (!this.synth) { if (onEnd) onEnd(); return; }
      this.synth.cancel();
      if (!text || text.trim() === '') { if (onEnd) onEnd(); return; }
      const utterance = new SpeechSynthesisUtterance(text.trim());
      utterance.rate = this.rate;
      utterance.pitch = this.pitch;
      utterance.lang = this.lang;

      if (this.voices.length > 0) {
        const preferredVoice = this.voices.find(v => 
          (this.lang === 'en-US' && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Zira') || v.name.includes('US'))) ||
          (this.lang === 'en-GB' && (v.name.includes('Daniel') || v.name.includes('George') || v.name.includes('UK')))
        ) || this.voices[0];
        if (preferredVoice) utterance.voice = preferredVoice;
      }

      utterance.onend = () => { if (onEnd) onEnd(); };
      utterance.onerror = () => { if (onEnd) onEnd(); };
      this.synth.speak(utterance);
    }
  }
  const tts = new TTSService();

  // =========================================================================
  // 3-1. Web Audio API 효과음 & 인터랙션 사운드 서비스
  // =========================================================================
  class SoundEffectService {
    constructor() {
      this.ctx = null;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playCorrect() {
      try {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        // 화음 정답 멜로디: C5 (523Hz) -> E5 (659Hz) -> G5 (784Hz) -> C6 (1046Hz)
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.07);

          gain.gain.setValueAtTime(0, now + idx * 0.07);
          gain.gain.linearRampToValueAtTime(0.22, now + idx * 0.07 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.32);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start(now + idx * 0.07);
          osc.stop(now + idx * 0.07 + 0.35);
        });
      } catch (e) {
        console.warn('Audio play error:', e);
      }
    }

    playWrong() {
      try {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        // 오답 경고음 (하강 톱니파 버저)
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(130, now + 0.28);

        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.32);
      } catch (e) {
        console.warn('Audio play error:', e);
      }
    }
  }
  const sounds = new SoundEffectService();

  // 인터랙티브 폭죽 파티클 효과
  function triggerConfetti(targetElement) {
    try {
      const rect = targetElement ? targetElement.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const colors = ['#10B981', '#3B82F6', '#6366F1', '#F59E0B', '#EC4899', '#8B5CF6', '#F43F5E'];
      const particleCount = 28;

      for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.className = 'fixed pointer-events-none z-50 rounded-full';
        const size = Math.random() * 8 + 6;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        p.style.left = `${centerX}px`;
        p.style.top = `${centerY}px`;

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 120 + 60;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity - 40;

        p.style.transform = 'translate(-50%, -50%)';
        p.style.transition = 'transform 0.65s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.65s ease-out';

        document.body.appendChild(p);

        requestAnimationFrame(() => {
          p.style.transform = `translate(calc(-50% + ${vx}px), calc(-50% + ${vy}px)) rotate(${Math.random() * 360}deg) scale(${Math.random() * 0.5 + 0.5})`;
          p.style.opacity = '0';
        });

        setTimeout(() => {
          if (p.parentNode) p.parentNode.removeChild(p);
        }, 700);
      }
    } catch (e) {}
  }

  // =========================================================================
  // 4. 로컬 스토리지 & 학습 통계 서비스
  // =========================================================================
  const STORAGE_KEYS = {
    WORDBOOKS: 'vq_wordbooks',
    BOOKMARKS: 'vq_bookmarks',
    WRONG_ANSWERS: 'vq_wrong_answers',
    SETTINGS: 'vq_settings',
    STREAK: 'vq_streak'
  };

  class StorageService {
    constructor() { this.initDefaults(); }

    initDefaults() {
      if (!localStorage.getItem(STORAGE_KEYS.WORDBOOKS)) {
        const initialWordbooks = [
          {
            id: 'wb_sample_1',
            title: '2022 수능/모의고사 빈출 어휘 10선',
            description: '자주 출제되는 고난도 핵심 단어 모음',
            color: '#EC4899',
            createdAt: new Date().toISOString(),
            words: [
              { id: 'wb_s1_01', word: 'ubiquitous', phonetic: '/juːˈbɪkwɪtəs/', pos: 'a.', meaning: '어디에나 있는, 흔한', example: 'Smartphones have become ubiquitous in modern society.', exampleKo: '스마트폰은 현대 사회에서 어디에나 존재하게 되었다.', synonyms: ['omnipresent', 'pervasive'] },
              { id: 'wb_s1_02', word: 'meticulous', phonetic: '/məˈtɪkjələs/', pos: 'a.', meaning: '꼼꼼한, 세심한', example: 'She did meticulous research before writing the report.', exampleKo: '그녀는 보고서를 작성하기 전에 꼼꼼한 조사를 했다.', synonyms: ['thorough', 'diligent'] }
            ]
          }
        ];
        this.saveWordbooks(initialWordbooks);
      }
      if (!localStorage.getItem(STORAGE_KEYS.BOOKMARKS)) this.saveBookmarks([]);
      if (!localStorage.getItem(STORAGE_KEYS.WRONG_ANSWERS)) this.saveWrongAnswers([]);
      if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
        this.saveSettings({ theme: 'light', ttsSpeed: 0.9, ttsAccent: 'en-US' });
      }
      this.checkAndUpdateStreak();
    }

    getWordbooks() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.WORDBOOKS) || '[]'); } catch { return []; }
    }
    saveWordbooks(wb) { localStorage.setItem(STORAGE_KEYS.WORDBOOKS, JSON.stringify(wb)); }
    getWordbookById(id) { return this.getWordbooks().find(w => w.id === id) || null; }

    createWordbook(title, description = '', color = '#3B82F6', words = []) {
      const wordbooks = this.getWordbooks();
      const newWb = {
        id: 'wb_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 4),
        title: title.trim(),
        description: description.trim(),
        color: color || '#3B82F6',
        createdAt: new Date().toISOString(),
        words: words || []
      };
      wordbooks.unshift(newWb);
      this.saveWordbooks(wordbooks);
      return newWb;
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
        phonetic: wordData.phonetic || '',
        pos: wordData.pos || 'n.',
        meaning: wordData.meaning.trim(),
        example: wordData.example || '',
        exampleKo: wordData.exampleKo || '',
        synonyms: wordData.synonyms || [],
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
      const added = wordsList.map(item => ({
        id: 'w_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 4),
        word: item.word.trim(),
        phonetic: item.phonetic || '',
        pos: item.pos || 'n.',
        meaning: item.meaning.trim(),
        example: item.example || '',
        exampleKo: item.exampleKo || '',
        synonyms: item.synonyms || [],
        createdAt: new Date().toISOString()
      }));
      wb.words.push(...added);
      this.saveWordbooks(wordbooks);
      return added.length;
    }

    removeWordFromWordbook(wordbookId, wordId) {
      const wordbooks = this.getWordbooks();
      const wb = wordbooks.find(w => w.id === wordbookId);
      if (!wb) return false;
      wb.words = wb.words.filter(w => w.id !== wordId);
      this.saveWordbooks(wordbooks);
      return true;
    }

    getBookmarks() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKMARKS) || '[]'); } catch { return []; }
    }
    saveBookmarks(b) { localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(b)); }
    isBookmarked(wordId) { return this.getBookmarks().some(b => b.id === wordId); }
    toggleBookmark(wordObj) {
      let b = this.getBookmarks();
      const exists = b.some(item => item.id === wordObj.id);
      if (exists) b = b.filter(item => item.id !== wordObj.id);
      else b.push({ ...wordObj, bookmarkedAt: new Date().toISOString() });
      this.saveBookmarks(b);
      return !exists;
    }

    getWrongAnswers() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.WRONG_ANSWERS) || '[]'); } catch { return []; }
    }
    saveWrongAnswers(w) { localStorage.setItem(STORAGE_KEYS.WRONG_ANSWERS, JSON.stringify(w)); }
    addWrongAnswer(wordObj, userWrongChoice = '') {
      if (!wordObj || !wordObj.word) return;
      const wrongs = this.getWrongAnswers();
      const existing = wrongs.find(w => w.word.toLowerCase() === wordObj.word.toLowerCase());
      if (existing) {
        existing.wrongCount = (existing.wrongCount || 1) + 1;
        existing.lastWrongAt = new Date().toISOString();
        existing.lastUserChoice = userWrongChoice;
      } else {
        wrongs.push({ ...wordObj, wrongCount: 1, lastWrongAt: new Date().toISOString(), lastUserChoice: userWrongChoice });
      }
      this.saveWrongAnswers(wrongs);
    }
    removeWrongAnswer(wordId) {
      const wrongs = this.getWrongAnswers().filter(w => w.id !== wordId);
      this.saveWrongAnswers(wrongs);
    }
    clearWrongAnswers() { this.saveWrongAnswers([]); }

    getStreakData() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.STREAK) || '{"currentStreak": 1, "lastStudyDate": "", "totalStudiedWords": 0}'); } catch { return { currentStreak: 1, lastStudyDate: '', totalStudiedWords: 0 }; }
    }
    checkAndUpdateStreak() {
      const s = this.getStreakData();
      if (!s.lastStudyDate) s.lastStudyDate = new Date().toISOString().slice(0, 10);
      localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(s));
    }
    recordStudySession(count) {
      const s = this.getStreakData();
      const today = new Date().toISOString().slice(0, 10);
      const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      if (s.lastStudyDate === yest) s.currentStreak += 1;
      else if (s.lastStudyDate !== today) s.currentStreak = 1;
      s.lastStudyDate = today;
      s.totalStudiedWords = (s.totalStudiedWords || 0) + count;
      localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(s));
    }

    getSettings() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '{}'); } catch { return { theme: 'light', ttsSpeed: 0.9, ttsAccent: 'en-US' }; }
    }
    saveSettings(s) { localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(s)); }
  }
  const storage = new StorageService();

  // =========================================================================
  // 5. 공유 & 파서 서비스
  // =========================================================================
  class SharingService {
    parseBulkText(text) {
      if (!text || text.trim() === '') return [];
      const lines = text.split(/\r?\n/);
      const words = [];
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('//')) continue;
        let word = '', meaning = '', example = '';
        if (trimmed.includes(' - ')) {
          const parts = trimmed.split(' - ');
          word = parts[0].trim(); meaning = parts[1].trim(); if (parts[2]) example = parts[2].trim();
        } else if (trimmed.includes(' : ')) {
          const parts = trimmed.split(' : ');
          word = parts[0].trim(); meaning = parts[1].trim(); if (parts[2]) example = parts[2].trim();
        } else if (trimmed.includes('\t')) {
          const parts = trimmed.split('\t');
          word = parts[0].trim(); meaning = parts[1].trim(); if (parts[2]) example = parts[2].trim();
        } else if (trimmed.includes('/')) {
          const parts = trimmed.split('/');
          word = parts[0].trim(); meaning = parts[1].trim(); if (parts[2]) example = parts[2].trim();
        } else if (trimmed.includes(',')) {
          const parts = trimmed.split(',');
          word = parts[0].trim(); meaning = parts[1].trim(); if (parts[2]) example = parts.slice(2).join(',').trim();
        } else {
          const match = trimmed.match(/^([a-zA-Z\s\-']+)\s+(.*)$/);
          if (match) { word = match[1].trim(); meaning = match[2].trim(); }
          else { word = trimmed; meaning = ''; }
        }
        if (word) words.push({ word, meaning: meaning || '뜻 미입력', example, pos: 'n.' });
      }
      return words;
    }

    exportToJSON(wordbook) {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(wordbook, null, 2));
      const a = document.createElement('a');
      a.setAttribute("href", dataStr);
      a.setAttribute("download", `${wordbook.title.replace(/[\s/\\:*?"<>|]/g, '_')}_wordbook.json`);
      document.body.appendChild(a);
      a.click();
      a.remove();
    }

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
      const a = document.createElement('a');
      a.setAttribute('href', url);
      a.setAttribute('download', `${wordbook.title.replace(/[\s/\\:*?"<>|]/g, '_')}.csv`);
      document.body.appendChild(a);
      a.click();
      a.remove();
    }

    generateShareLink(wordbook) {
      try {
        const minData = {
          t: wordbook.title,
          d: wordbook.description || '',
          c: wordbook.color || '#3B82F6',
          w: wordbook.words.map(w => ({ w: w.word, m: w.meaning, p: w.pos || 'n.', ph: w.phonetic || '', ex: w.example || '', ek: w.exampleKo || '' }))
        };
        const jsonStr = JSON.stringify(minData);
        const encoded = btoa(encodeURIComponent(jsonStr));
        const currentUrl = window.location.href.split('#')[0];
        return `${currentUrl}#share=${encoded}`;
      } catch { return ''; }
    }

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
            word: w.w, meaning: w.m, pos: w.p || 'n.', phonetic: w.ph || '', example: w.ex || '', exampleKo: w.ek || ''
          }))
        };
      } catch { return null; }
    }

    renderQRCodeToCanvas(canvas, text, size = 180) {
      if (!canvas) return;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (typeof window.qrcode === 'function') {
        try {
          const qr = window.qrcode(0, 'M');
          qr.addData(text);
          qr.make();
          const count = qr.getModuleCount();
          const tile = size / count;
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, size, size);
          ctx.fillStyle = '#1E293B';
          for (let r = 0; r < count; r++) {
            for (let c = 0; c < count; c++) {
              if (qr.isDark(r, c)) ctx.fillRect(c * tile, r * tile, tile + 0.5, tile + 0.5);
            }
          }
          return;
        } catch {}
      }
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = '#1E293B';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('공유 링크 생성 완료', size / 2, size / 2);
    }
  }
  const sharing = new SharingService();

  // =========================================================================
  // 5.5 온라인 영어 사전 API 연동 및 실시간 번역 서비스
  // =========================================================================
  class DictionaryService {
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

        const cleanEnglishWord = engTranslated.split(/[,;/.\s]+/)[0].toLowerCase();
        if (!cleanEnglishWord || cleanEnglishWord.length < 2) {
          throw new Error('Invalid translated English word');
        }

        const dictResult = await this.searchByEnglish(cleanEnglishWord);
        if (dictResult) {
          dictResult.meaning = cleanKo;
          dictResult.koreanTranslation = cleanKo;
          this.memoryCache.set(cleanKo.toLowerCase(), dictResult);
          this.saveToStorage();
          return dictResult;
        }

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
  const dictionary = new DictionaryService();

  // =========================================================================
  // 6. 퀴즈 엔진
  // =========================================================================
  class QuizEngine {
    constructor(wordPool = []) { this.wordPool = [...wordPool]; }
    shuffle(array) {
      const arr = [...array];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    generateMultipleChoiceQuiz(count = 10) {
      if (this.wordPool.length === 0) return [];
      const shuffled = this.shuffle(this.wordPool);
      const targetCount = Math.min(count, shuffled.length);
      const quizItems = [];

      for (let i = 0; i < targetCount; i++) {
        const cur = shuffled[i];
        const otherWords = this.wordPool.filter(w => w.word !== cur.word);
        let wrongChoices = this.shuffle(otherWords).slice(0, 3);
        if (wrongChoices.length < 3) {
          const fallback = getAllCurriculumWords().filter(w => w.word !== cur.word && !wrongChoices.some(wc => wc.word === w.word));
          wrongChoices = [...wrongChoices, ...this.shuffle(fallback).slice(0, 3 - wrongChoices.length)];
        }
        const options = this.shuffle([
          { text: cur.meaning, isCorrect: true },
          ...wrongChoices.map(w => ({ text: w.meaning, isCorrect: false }))
        ]);
        quizItems.push({
          id: `quiz_mc_${i}`,
          type: 'multipleChoice',
          prompt: cur.word,
          phonetic: cur.phonetic,
          pos: cur.pos,
          correctAnswer: cur.meaning,
          options,
          wordObj: cur
        });
      }
      return quizItems;
    }

    generateSpellingQuiz(count = 10) {
      if (this.wordPool.length === 0) return [];
      const shuffled = this.shuffle(this.wordPool);
      const targetCount = Math.min(count, shuffled.length);
      const quizItems = [];

      for (let i = 0; i < targetCount; i++) {
        const cur = shuffled[i];
        const len = cur.word.length;
        let hint = len <= 3 ? cur.word[0] + ' _'.repeat(len - 1) : cur.word[0] + ' _'.repeat(len - 2) + ' ' + cur.word[len - 1];
        quizItems.push({
          id: `quiz_sp_${i}`,
          type: 'spelling',
          promptMeaning: cur.meaning,
          targetWord: cur.word.toLowerCase(),
          hintMask: hint,
          pos: cur.pos,
          wordObj: cur
        });
      }
      return quizItems;
    }

    generateSentenceClozeQuiz(count = 10) {
      const withEx = this.wordPool.filter(w => w.example && w.example.trim() !== '');
      if (withEx.length === 0) return this.generateMultipleChoiceQuiz(count);

      const shuffled = this.shuffle(withEx);
      const targetCount = Math.min(count, shuffled.length);
      const quizItems = [];

      for (let i = 0; i < targetCount; i++) {
        const cur = shuffled[i];
        const regex = new RegExp(`\\b${cur.word}\\b`, 'i');
        const cloze = cur.example.replace(regex, '__________');
        const others = this.wordPool.filter(w => w.word !== cur.word);
        let wrongChoices = this.shuffle(others).slice(0, 3);
        if (wrongChoices.length < 3) {
          const fallback = getAllCurriculumWords().filter(w => w.word !== cur.word && !wrongChoices.some(wc => wc.word === w.word));
          wrongChoices = [...wrongChoices, ...this.shuffle(fallback).slice(0, 3 - wrongChoices.length)];
        }
        const options = this.shuffle([
          { text: cur.word, isCorrect: true },
          ...wrongChoices.map(w => ({ text: w.word, isCorrect: false }))
        ]);
        quizItems.push({
          id: `quiz_cloze_${i}`,
          type: 'cloze',
          promptSentence: cloze,
          sentenceKo: cur.exampleKo,
          correctAnswer: cur.word,
          options,
          wordObj: cur
        });
      }
      return quizItems;
    }

    generateFlashcardDeck() { return this.shuffle(this.wordPool); }
  }

  // =========================================================================
  // 7. 메인 애플리케이션 코디네이터
  // =========================================================================
  class App {
    constructor() {
      this.currentTab = 'textbook';
      this.selectedTextbookId = 'random_100_core';
      this.selectedUnitNumber = 1;
      this.textbookSearchQuery = '';
      this.textbookPosFilter = 'ALL';
      this.viewMode = 'card';
      this.maskMode = 'none';
      this.currentPage = 1;
      this.pageSize = 10;
      this.selectedWordbookId = null;
      this.activeStudySession = null;
      this.activeStudyMode = null;
      this.extractedWords = [];
      this.activeWordList = [...RANDOM_100_WORDS];

      // 사전 검색 상태
      this.dictSearchQuery = '';
      this.dictAlphaFilter = 'ALL';
      this.dictPage = 1;
      try {
        this.recentDictSearches = JSON.parse(localStorage.getItem('vq_recent_searches') || '["resilience", "paradoxical", "unprecedented", "adapt", "perseverance"]');
      } catch {
        this.recentDictSearches = ['resilience', 'paradoxical', 'unprecedented', 'adapt', 'perseverance'];
      }

      this.init();
    }

    init() {
      this.applyTheme();
      this.bindNavigation();
      this.bindGlobalEvents();
      this.checkShareLink();
      this.render();
    }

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

    bindNavigation() {
      document.querySelectorAll('[data-nav-tab]').forEach(el => {
        el.addEventListener('click', () => {
          this.switchTab(el.getAttribute('data-nav-tab'));
        });
      });
    }

    switchTab(tabName) {
      this.currentTab = tabName;
      document.querySelectorAll('[data-nav-tab]').forEach(el => {
        const isCur = el.getAttribute('data-nav-tab') === tabName;
        if (isCur) {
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

    checkShareLink() {
      if (window.location.hash && window.location.hash.includes('share=')) {
        const shared = sharing.decodeShareLink(window.location.hash);
        if (shared && shared.words && shared.words.length > 0) {
          setTimeout(() => this.showImportSharedModal(shared), 400);
        }
      }
    }

    showImportSharedModal(sharedData) {
      const modal = document.getElementById('modal-container');
      modal.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
          <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 dark:border-slate-700">
            <h3 class="text-xl font-bold text-center text-slate-800 dark:text-white mb-2">공유받은 단어장 등록</h3>
            <p class="text-center text-sm text-slate-500 dark:text-slate-400 mb-6">
              <strong class="text-blue-600 dark:text-blue-400">"${sharedData.title}"</strong> (${sharedData.words.length}개 단어) 단어장을 저장할까요?
            </p>
            <div class="flex gap-3">
              <button id="btn-cancel-shared" class="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-sm">취소</button>
              <button id="btn-confirm-shared" class="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md">저장하기</button>
            </div>
          </div>
        </div>
      `;
      document.getElementById('btn-cancel-shared').onclick = () => { modal.innerHTML = ''; window.location.hash = ''; };
      document.getElementById('btn-confirm-shared').onclick = () => {
        storage.createWordbook(sharedData.title, sharedData.description, sharedData.color, sharedData.words);
        modal.innerHTML = ''; window.location.hash = '';
        this.showToast('단어장이 성공적으로 저장되었습니다!');
        this.switchTab('my-wordbooks');
      };
    }

    bindGlobalEvents() {
      const themeBtn = document.getElementById('btn-theme-toggle');
      if (themeBtn) themeBtn.onclick = () => this.toggleTheme();

      const quickSearchTrigger = document.getElementById('btn-quick-search-trigger');
      if (quickSearchTrigger) {
        quickSearchTrigger.onclick = () => {
          this.switchTab('dictionary');
        };
      }

      // 글로벌 단축키: "/" 또는 "Ctrl+K"를 누르면 사전 검색으로 즉시 이동
      window.addEventListener('keydown', (e) => {
        if ((e.key === '/' || (e.ctrlKey && e.key === 'k')) && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
          e.preventDefault();
          this.switchTab('dictionary');
          setTimeout(() => {
            const input = document.getElementById('input-dictionary-search');
            if (input) {
              input.focus();
              input.select();
            }
          }, 100);
        }
      });
    }

    showToast(msg, type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const toast = document.createElement('div');
      toast.className = `px-5 py-3 rounded-2xl shadow-xl text-sm font-semibold flex items-center gap-2 transform transition-all duration-300 translate-y-2 opacity-0 text-white ${
        type === 'error' ? 'bg-rose-500' : 'bg-slate-800 dark:bg-slate-700'
      }`;
      toast.innerHTML = `<span>${msg}</span>`;
      container.appendChild(toast);
      setTimeout(() => toast.classList.remove('translate-y-2', 'opacity-0'), 10);
      setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
      }, 2500);
    }

    render() {
      const main = document.getElementById('main-content');
      if (!main) return;
      if (this.currentTab === 'textbook') this.renderTextbookTab(main);
      else if (this.currentTab === 'dictionary') this.renderDictionaryTab(main);
      else if (this.currentTab === 'my-wordbooks') this.renderMyWordbooksTab(main);
      else if (this.currentTab === 'study') this.renderStudyTab(main);
      else if (this.currentTab === 'doc-analyzer') this.renderDocAnalyzerTab(main);
      else if (this.currentTab === 'wrong-answers') this.renderWrongAnswersTab(main);
      else if (this.currentTab === 'settings') this.renderSettingsTab(main);
    }

    getPosBadgeHTML(pos) {
      const p = (pos || '').toLowerCase();
      let colorClass = 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      if (p.includes('v.')) colorClass = 'bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      else if (p.includes('a.') || p.includes('adj')) colorClass = 'bg-purple-50 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      else if (p.includes('ad.') || p.includes('adv')) colorClass = 'bg-amber-50 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800';
      else if (p.includes('idiom') || p.includes('phr')) colorClass = 'bg-rose-50 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800';
      return `<span class="px-2 py-0.5 rounded-lg border text-[11px] font-bold ${colorClass}">${pos || 'n.'}</span>`;
    }

    shuffleRandomWords() {
      const arr = [...this.activeWordList];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      this.activeWordList = arr;
      this.currentPage = 1;
      this.showToast('🎲 100개 영단어가 무작위로 섞였습니다! (1페이지로 이동)');
      this.render();
    }

    resetRandomWordsOrder() {
      this.activeWordList = [...RANDOM_100_WORDS];
      this.currentPage = 1;
      this.showToast('기본 순서(1~100번)로 초기화되었습니다.');
      this.render();
    }

    // 1. 랜덤 100 영단어 탭 (10페이지 x 10단어 분할 + 셔플 & 스마트 학습)
    renderTextbookTab(container) {
      let words = [...this.activeWordList];

      if (this.textbookSearchQuery) {
        const q = this.textbookSearchQuery.toLowerCase();
        words = words.filter(w => w.word.toLowerCase().includes(q) || w.meaning.includes(q));
      }
      if (this.textbookPosFilter !== 'ALL') {
        words = words.filter(w => (w.pos || '').includes(this.textbookPosFilter));
      }

      // 10단어 x 10페이지 페이지네이션
      const totalWordsCount = words.length;
      const totalPages = Math.max(1, Math.ceil(totalWordsCount / this.pageSize));
      if (this.currentPage > totalPages) this.currentPage = 1;
      const startIdx = (this.currentPage - 1) * this.pageSize;
      const pagedWords = words.slice(startIdx, startIdx + this.pageSize);

      container.innerHTML = `
        <div class="space-y-6">
          <!-- 1. 헤더 및 액션 배너 -->
          <div class="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-6 text-white shadow-lg space-y-4">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-black backdrop-blur-sm">
                  <span>🎲 수능 & 고교 필수 랜덤 100 영단어</span>
                </span>
                <h1 class="text-2xl sm:text-3xl font-black mt-1">100단어 마스터 (10페이지 분할)</h1>
                <p class="text-xs sm:text-sm text-blue-100 mt-1">
                  1페이지당 10단어씩 총 10개 페이지 구성 • 발음기호(IPA), 한글 뜻, 유의어, 뉘앙스 팁, 실전 예문 수록
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <button id="btn-shuffle-random-words" class="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-900 rounded-2xl font-black text-sm shadow-md transition flex items-center gap-1.5">
                  <span>🎲 100단어 무작위 셔플</span>
                </button>
                <button id="btn-start-cur-page-flashcard" class="px-4 py-2.5 bg-white text-blue-600 hover:bg-blue-50 rounded-2xl font-black text-sm shadow-md transition flex items-center gap-1.5">
                  <span>🗂️ 현재 페이지(${this.currentPage}P) 플래시카드</span>
                </button>
                <button id="btn-start-all-flashcard" class="px-4 py-2.5 bg-blue-500/40 hover:bg-blue-500/60 border border-white/30 text-white rounded-2xl font-black text-sm transition">
                  <span>✨ 100단어 전체 암기</span>
                </button>
              </div>
            </div>

            <!-- 10페이지 원터치 바로가기 탭 바 -->
            <div class="pt-3 border-t border-white/15">
              <div class="text-[11px] font-bold text-blue-200 mb-2 flex items-center justify-between">
                <span>⚡ 페이지 바로가기 (1~10페이지, 각 10단어)</span>
                <button id="btn-reset-order" class="text-xs text-blue-200 hover:text-white underline font-semibold">기본 순서로 리셋</button>
              </div>
              <div class="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                ${Array.from({ length: 10 }, (_, i) => i + 1).map(p => {
                  const isCurrent = p === this.currentPage;
                  const pageStartNum = (p - 1) * 10 + 1;
                  const pageEndNum = p * 10;
                  return `
                    <button data-quick-page="${p}" class="quick-page-chip py-2 px-1 rounded-xl text-center transition flex flex-col items-center justify-center ${
                      isCurrent
                        ? 'bg-white text-blue-700 font-black shadow-md scale-105'
                        : 'bg-white/10 hover:bg-white/20 text-white/90 font-bold'
                    }">
                      <span class="text-xs font-black">${p}P</span>
                      <span class="text-[9px] opacity-75 font-mono">${pageStartNum}~${pageEndNum}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <!-- 가독성 컨트롤 툴바 (검색, 품사필터, 깜빡이, 뷰모드) -->
          <div id="textbook-words-anchor" class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <div class="flex items-center gap-2 flex-1">
              <input id="input-textbook-search" type="text" value="${this.textbookSearchQuery}" placeholder="100단어 중 검색 (단어/뜻)..." class="w-full sm:w-60 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none">
              <div class="hidden sm:flex items-center gap-1">
                ${['ALL', 'v.', 'n.', 'a.', 'idiom'].map(pos => `
                  <button data-pos-filter="${pos}" class="pos-filter-btn px-2.5 py-1.5 rounded-lg text-[11px] font-bold ${
                    this.textbookPosFilter === pos ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }">${pos === 'ALL' ? '전체' : pos}</button>
                `).join('')}
              </div>
            </div>

            <div class="flex items-center justify-between sm:justify-end gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-700">
              <div class="flex items-center bg-slate-100 dark:bg-slate-900/80 p-1 rounded-xl gap-0.5 text-xs font-bold">
                <button data-mask-mode="none" class="btn-mask-mode px-2.5 py-1 rounded-lg ${this.maskMode === 'none' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs' : 'text-slate-500'}">👁️ 전체</button>
                <button data-mask-mode="meaning" class="btn-mask-mode px-2.5 py-1 rounded-lg ${this.maskMode === 'meaning' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs' : 'text-slate-500'}">🙈 뜻가리기</button>
                <button data-mask-mode="word" class="btn-mask-mode px-2.5 py-1 rounded-lg ${this.maskMode === 'word' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs' : 'text-slate-500'}">🕶️ 단어가리기</button>
              </div>

              <div class="flex items-center bg-slate-100 dark:bg-slate-900/80 p-1 rounded-xl gap-0.5 text-xs font-bold">
                <button id="btn-view-card" class="px-2.5 py-1 rounded-lg ${this.viewMode === 'card' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs' : 'text-slate-500'}" title="카드 뷰">🗂️ 카드</button>
                <button id="btn-view-list" class="px-2.5 py-1 rounded-lg ${this.viewMode === 'list' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs' : 'text-slate-500'}" title="1줄 리스트 뷰">📋 리스트</button>
              </div>
            </div>
          </div>

          <!-- 2. 단어 목록 영역 (10개씩 페이징 표시) -->
          ${pagedWords.length === 0 ? `
            <div class="py-16 text-center text-slate-400 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
              일치하는 단어가 없습니다.
            </div>
          ` : this.viewMode === 'card' ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${pagedWords.map((w, i) => this.renderWordCardHTML(w, startIdx + i)).join('')}
            </div>
          ` : `
            <div class="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
              <div class="divide-y divide-slate-100 dark:divide-slate-700/60">
                ${pagedWords.map((w, i) => this.renderWordListRowHTML(w, startIdx + i)).join('')}
              </div>
            </div>
          `}

          <!-- 3. 10페이지 네비게이션 컨트롤러 -->
          <div class="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
            <span class="text-xs font-bold text-slate-500 dark:text-slate-400">
              총 <strong>${totalWordsCount}</strong>개 중 <strong>${startIdx + 1} ~ ${Math.min(startIdx + this.pageSize, totalWordsCount)}</strong>번 표시 (페이지 ${this.currentPage} / ${totalPages})
            </span>

            <div class="flex items-center gap-1.5">
              <!-- 이전 페이지 버튼 -->
              <button id="btn-page-prev" class="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 transition ${
                this.currentPage === 1 ? 'opacity-30 cursor-not-allowed bg-slate-50 dark:bg-slate-900 text-slate-400' : 'bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
              }" ${this.currentPage === 1 ? 'disabled' : ''}>
                ◀ 이전
              </button>

              <!-- 페이지 번호 버튼들 (1 ~ 10) -->
              <div class="flex items-center gap-1">
                ${Array.from({ length: totalPages }, (_, i) => i + 1).map(p => `
                  <button data-page-target="${p}" class="btn-page-num w-8 h-8 rounded-xl text-xs font-extrabold transition ${
                    p === this.currentPage
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }">${p}</button>
                `).join('')}
              </div>

              <!-- 다음 페이지 버튼 -->
              <button id="btn-page-next" class="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 transition ${
                this.currentPage === totalPages ? 'opacity-30 cursor-not-allowed bg-slate-50 dark:bg-slate-900 text-slate-400' : 'bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
              }" ${this.currentPage === totalPages ? 'disabled' : ''}>
                다음 ▶
              </button>
            </div>
          </div>
        </div>
      `;

      // 이벤트 리스너 바인딩
      const shuffleBtn = document.getElementById('btn-shuffle-random-words');
      if (shuffleBtn) shuffleBtn.onclick = () => this.shuffleRandomWords();

      const resetBtn = document.getElementById('btn-reset-order');
      if (resetBtn) resetBtn.onclick = () => this.resetRandomWordsOrder();

      const curPageFlashBtn = document.getElementById('btn-start-cur-page-flashcard');
      if (curPageFlashBtn) {
        curPageFlashBtn.onclick = () => {
          this.startStudySessionWithWords('flashcard', pagedWords, `랜덤 영단어 ${this.currentPage}페이지 (${pagedWords.length}단어)`);
        };
      }

      const allFlashBtn = document.getElementById('btn-start-all-flashcard');
      if (allFlashBtn) {
        allFlashBtn.onclick = () => {
          this.startStudySessionWithWords('flashcard', this.activeWordList, `랜덤 100 영단어 전체 (100단어)`);
        };
      }

      container.querySelectorAll('.quick-page-chip').forEach(btn => {
        btn.onclick = () => {
          this.currentPage = parseInt(btn.getAttribute('data-quick-page'));
          this.renderTextbookTab(container);
          const anchor = document.getElementById('textbook-words-anchor');
          if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
      });

      document.getElementById('input-textbook-search').oninput = (e) => {
        this.textbookSearchQuery = e.target.value;
        this.currentPage = 1;
        this.renderTextbookTab(container);
      };

      container.querySelectorAll('.pos-filter-btn').forEach(btn => {
        btn.onclick = () => {
          this.textbookPosFilter = btn.getAttribute('data-pos-filter');
          this.currentPage = 1;
          this.renderTextbookTab(container);
        };
      });

      container.querySelectorAll('.btn-mask-mode').forEach(btn => {
        btn.onclick = () => {
          this.maskMode = btn.getAttribute('data-mask-mode');
          this.renderTextbookTab(container);
        };
      });

      document.getElementById('btn-view-card').onclick = () => {
        this.viewMode = 'card';
        this.renderTextbookTab(container);
      };

      document.getElementById('btn-view-list').onclick = () => {
        this.viewMode = 'list';
        this.renderTextbookTab(container);
      };

      // 페이지네이션 버튼 바인딩
      const prevBtn = document.getElementById('btn-page-prev');
      const nextBtn = document.getElementById('btn-page-next');
      const scrollToAnchor = () => {
        const anchor = document.getElementById('textbook-words-anchor');
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };

      if (prevBtn) {
        prevBtn.onclick = () => {
          if (this.currentPage > 1) {
            this.currentPage -= 1;
            this.renderTextbookTab(container);
            scrollToAnchor();
          }
        };
      }

      if (nextBtn) {
        nextBtn.onclick = () => {
          if (this.currentPage < totalPages) {
            this.currentPage += 1;
            this.renderTextbookTab(container);
            scrollToAnchor();
          }
        };
      }
      container.querySelectorAll('.btn-page-num').forEach(btn => {
        btn.onclick = () => {
          const targetPage = parseInt(btn.getAttribute('data-page-target'));
          if (targetPage !== this.currentPage) {
            this.currentPage = targetPage;
            this.renderTextbookTab(container);
            scrollToAnchor();
          }
        };
      });

      this.bindWordCardActions(container);
    }

    startStudySessionWithWords(mode, wordsArray, title) {
      if (!wordsArray || wordsArray.length === 0) {
        this.showToast('학습할 단어가 없습니다.', 'error');
        return;
      }
      this.activeStudyMode = mode;
      const engine = new QuizEngine(wordsArray);
      let sessionData = null;

      if (mode === 'flashcard') {
        sessionData = {
          mode: 'flashcard',
          deck: engine.generateFlashcardDeck(),
          currentIndex: 0,
          flipped: false,
          mastered: [],
          reviewNeeded: [],
          title: title || '플래시카드 암기'
        };
      } else if (mode === 'multipleChoice') {
        sessionData = {
          mode: 'multipleChoice',
          questions: engine.generateMultipleChoiceQuiz(Math.min(10, wordsArray.length)),
          currentIndex: 0,
          userAnswers: [],
          score: 0,
          title: title || '4지선다 퀴즈'
        };
      }
      this.activeStudySession = sessionData;
      this.currentTab = 'study';
      this.render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    renderWordCardHTML(w, idx) {
      const isBookmarked = storage.isBookmarked(w.id);
      const isWordMasked = this.maskMode === 'word';
      const isMeaningMasked = this.maskMode === 'meaning';
      const synonymsList = w.synonyms && w.synonyms.length > 0 ? w.synonyms : [];
      const itemNum = idx !== undefined ? idx + 1 : (w.num || 1);

      return `
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-100 dark:border-slate-700/80 custom-shadow flex flex-col justify-between" data-word-id="${w.id}">
          <div>
            <div class="flex items-start justify-between gap-2 mb-2">
              <div class="flex items-baseline gap-2 flex-wrap">
                <span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 text-xs font-mono font-bold">#${itemNum}</span>
                <h3 class="text-xl font-extrabold text-slate-800 dark:text-white ${isWordMasked ? 'mask-blur' : ''}" title="${isWordMasked ? '클릭하면 단어가 보입니다' : ''}">
                  ${w.word}
                </h3>
                <span class="text-xs font-mono text-slate-400">${w.phonetic || ''}</span>
                ${this.getPosBadgeHTML(w.pos)}
              </div>
              <div class="flex items-center gap-1">
                <button class="btn-card-tts p-1.5 rounded-xl text-slate-400 hover:text-blue-600" data-word="${w.word}" title="발음 듣기">
                  🔊
                </button>
                <button class="btn-card-bookmark p-1.5 rounded-xl ${isBookmarked ? 'text-amber-500 font-bold' : 'text-slate-400'}" data-word-id="${w.id}" title="즐겨찾기">
                  ⭐
                </button>
              </div>
            </div>

            <div class="text-base font-bold text-slate-700 dark:text-slate-200 mb-2 ${isMeaningMasked ? 'mask-blur' : ''}" title="${isMeaningMasked ? '클릭하면 뜻이 보입니다' : ''}">
              ${w.meaning}
            </div>

            ${w.koreanTip ? `
              <div class="bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 rounded-xl p-2.5 mb-2.5 text-xs text-amber-800 dark:text-amber-300">
                <span class="font-bold">💡 뉘앙스/어원:</span> ${w.koreanTip}
              </div>
            ` : ''}

            ${synonymsList.length > 0 ? `
              <div class="flex items-center gap-1.5 flex-wrap mb-3">
                <span class="text-[11px] font-bold text-slate-400">비슷한 단어:</span>
                ${synonymsList.map(s => `
                  <button class="btn-syn-chip px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-600 hover:text-white text-[11px] font-bold transition flex items-center gap-0.5 border border-indigo-100 dark:border-indigo-800/60" data-word="${s}">
                    <span>${s}</span>
                    <span class="opacity-60 text-[9px]">🔊</span>
                  </button>
                `).join('')}
              </div>
            ` : ''}

            ${w.example ? `
              <div class="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-3.5 border border-slate-100 dark:border-slate-800/80 mb-3 text-xs">
                <p class="font-medium text-slate-700 dark:text-slate-300">${w.example}</p>
                ${w.exampleKo ? `<p class="text-slate-400 mt-1">${w.exampleKo}</p>` : ''}
              </div>
            ` : ''}
          </div>

          <div class="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs gap-2">
            <button class="btn-naver-link px-3 py-1.5 rounded-xl btn-naver-dict font-bold text-xs flex items-center gap-1 shadow-xs" data-word="${w.word}" title="네이버 영어사전 바로가기">
              <span>N 네이버 영어사전 검색</span>
            </button>
            <button class="btn-card-add-to-wb text-slate-500 hover:text-slate-800 dark:text-slate-300 font-semibold" data-word='${JSON.stringify(w).replace(/'/g, "&apos;")}'>
              ➕ 단어장 저장
            </button>
          </div>
        </div>
      `;
    }

    renderWordListRowHTML(w, idx) {
      const isBookmarked = storage.isBookmarked(w.id);
      const isWordMasked = this.maskMode === 'word';
      const isMeaningMasked = this.maskMode === 'meaning';
      const synonymsList = w.synonyms && w.synonyms.length > 0 ? w.synonyms.slice(0, 2) : [];

      return `
        <div class="p-4 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3" data-word-id="${w.id}">
          <div class="flex items-center gap-3 flex-1 min-w-0">
            <span class="text-xs font-mono text-slate-400 w-6 text-right">${idx + 1}</span>
            <div class="flex items-baseline gap-2 flex-wrap min-w-[160px]">
              <span class="font-black text-base text-slate-900 dark:text-white ${isWordMasked ? 'mask-blur' : ''}">
                ${w.word}
              </span>
              <span class="text-xs font-mono text-slate-400">${w.phonetic || ''}</span>
              ${this.getPosBadgeHTML(w.pos)}
            </div>
            <div class="text-sm font-bold text-slate-700 dark:text-slate-200 flex-1 truncate ${isMeaningMasked ? 'mask-blur' : ''}">
              ${w.meaning}
            </div>
            ${synonymsList.length > 0 ? `
              <div class="hidden md:flex items-center gap-1">
                ${synonymsList.map(s => `<span class="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 text-[10px] font-bold border border-indigo-100 dark:border-indigo-800">${s}</span>`).join('')}
              </div>
            ` : ''}
          </div>

          <div class="flex items-center justify-end gap-2 text-xs">
            <button class="btn-card-tts p-1.5 text-slate-400 hover:text-blue-600 rounded-lg" data-word="${w.word}">🔊</button>
            <button class="btn-naver-link px-2.5 py-1 rounded-lg btn-naver-dict font-bold text-[11px]" data-word="${w.word}">N 네이버</button>
            <button class="btn-card-bookmark p-1.5 ${isBookmarked ? 'text-amber-500 font-bold' : 'text-slate-400'}" data-word-id="${w.id}">⭐</button>
          </div>
        </div>
      `;
    }

    bindWordCardActions(container) {
      container.querySelectorAll('.mask-blur').forEach(el => {
        el.onclick = (e) => {
          e.stopPropagation();
          el.classList.toggle('is-revealed');
        };
      });

      container.querySelectorAll('.btn-card-tts').forEach(btn => {
        btn.onclick = (e) => { e.stopPropagation(); tts.speak(btn.getAttribute('data-word')); };
      });

      container.querySelectorAll('.btn-syn-chip').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          tts.speak(btn.getAttribute('data-word'));
        };
      });

      container.querySelectorAll('.btn-naver-link').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const word = btn.getAttribute('data-word');
          window.open(`https://en.dict.naver.com/#/search?query=${encodeURIComponent(word)}`, '_blank');
        };
      });

      container.querySelectorAll('.btn-card-bookmark').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const wordId = btn.getAttribute('data-word-id');
          const all = getAllCurriculumWords();
          const wObj = all.find(w => w.id === wordId) || storage.getWordbooks().flatMap(wb => wb.words).find(w => w.id === wordId);
          if (wObj) {
            const isNow = storage.toggleBookmark(wObj);
            btn.classList.toggle('text-amber-500', isNow);
            this.showToast(isNow ? '즐겨찾기에 추가되었습니다.' : '즐겨찾기에서 제거되었습니다.');
          }
        };
      });

      container.querySelectorAll('.btn-card-add-to-wb').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          try {
            const wObj = JSON.parse(btn.getAttribute('data-word').replace(/&apos;/g, "'"));
            this.showSelectWordbookModal(wObj);
          } catch {}
        };
      });
    }

    // =========================================================================
    // 2. 통합 영한/한영 사전 검색 탭 (Dictionary Search Tab)
    // =========================================================================
    renderDictionaryTab(container) {
      const q = (this.dictSearchQuery || '').trim();
      const allCurric = getAllCurriculumWords();
      const customWords = storage.getWordbooks().flatMap(wb => wb.words);

      let exactMatch = null;
      let matchedList = [];

      // 전체 내장 사전 어휘 풀 (700+ 단어)
      const allBuiltinWords = Object.keys(ESSENTIAL_DICT_KO).sort().map(k => ({
        id: 'dict_' + k,
        word: k,
        phonetic: ESSENTIAL_DICT_KO[k].phonetic || '',
        pos: ESSENTIAL_DICT_KO[k].pos || 'n.',
        meaning: ESSENTIAL_DICT_KO[k].meaning,
        example: ESSENTIAL_DICT_KO[k].example || '',
        exampleKo: '',
        synonyms: [],
        koreanTip: `${k}의 고교 & 수능 필수 사전적 의미입니다.`
      }));

      if (q) {
        const lowerQ = q.toLowerCase();
        
        // 1. 정확한 매칭 검색 (영단어 일치)
        exactMatch = allCurric.find(w => w.word.toLowerCase() === lowerQ) ||
                     customWords.find(w => w.word.toLowerCase() === lowerQ) ||
                     allBuiltinWords.find(w => w.word.toLowerCase() === lowerQ);

        // 2. 부분 일치 검색 (영단어 포함 또는 한글 뜻 포함)
        const combinedPool = [
          ...allCurric,
          ...allBuiltinWords,
          ...customWords
        ];

        const seenWords = new Set();
        matchedList = combinedPool.filter(w => {
          if (seenWords.has(w.word.toLowerCase())) return false;
          const wordMatches = w.word.toLowerCase().includes(lowerQ);
          const meaningMatches = (w.meaning || '').includes(q);
          if (wordMatches || meaningMatches) {
            seenWords.add(w.word.toLowerCase());
            return true;
          }
          return false;
        }).slice(0, 40);
      }

      // 탐색 브라우징용 (검색어가 없을 때 A~Z 색인 필터링)
      const activeAlpha = this.dictAlphaFilter || 'ALL';
      let browseList = allBuiltinWords;
      if (activeAlpha !== 'ALL') {
        browseList = allBuiltinWords.filter(w => w.word.toUpperCase().startsWith(activeAlpha));
      }

      const dictPageSize = 12;
      const totalDictPages = Math.ceil(browseList.length / dictPageSize) || 1;
      const currentDictPage = Math.min(Math.max(1, this.dictPage || 1), totalDictPages);
      const paginatedBrowseWords = browseList.slice((currentDictPage - 1) * dictPageSize, currentDictPage * dictPageSize);

      const alphabetList = ['ALL', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'Y', 'Z'];
      const hotKeywords = ['resilience', 'paradoxical', 'unprecedented', 'ubiquitous', 'meticulous', 'perseverance', 'breakthrough', 'adapt', 'spontaneous', 'take for granted', 'on the contrary'];

      container.innerHTML = `
        <div class="space-y-6">
          <!-- 1. 사전 검색 히어로 배너 -->
          <div class="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-5">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div class="max-w-2xl">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold backdrop-blur-sm mb-2">
                  <span>⚡ 기초·중고교·수능 필수 3,000+ 내장 영한사전</span>
                </span>
                <h1 class="text-2xl sm:text-4xl font-black tracking-tight">영단어 & 뜻 통합 사전 검색</h1>
                <p class="text-xs sm:text-sm text-blue-100 mt-1">수능·고교 필수 어휘와 뜻, 발음기호(IPA), 품사, 실전 예문을 즉시 찾아보세요.</p>
              </div>

              <!-- 사전 규모 배지 -->
              <div class="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 text-xs font-bold self-start md:self-auto">
                <span class="text-xl">📚</span>
                <div>
                  <div class="text-white font-extrabold">${allBuiltinWords.length}개 표제어 내장</div>
                  <div class="text-blue-200 text-[10px]">오프라인 즉시 조회 지원</div>
                </div>
              </div>
            </div>

            <!-- 대형 검색창 -->
            <div class="relative max-w-3xl">
              <div class="relative flex items-center bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-1.5 border border-white/20">
                <span class="pl-4 text-slate-400">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </span>
                <input id="input-dictionary-search" type="text" value="${q}" placeholder="영단어 또는 한글 뜻을 입력하세요 (예: resilience, 모순, adapt, 헌신)..." class="w-full bg-transparent px-3 py-3 text-sm sm:text-base font-bold text-slate-800 dark:text-white outline-none placeholder:text-slate-400 placeholder:font-normal">
                ${q ? `
                  <button id="btn-clear-dict-search" class="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white" title="검색어 지우기">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                  </button>
                ` : ''}
                <button id="btn-submit-dict-search" class="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs sm:text-sm font-extrabold shadow-md transition flex items-center gap-1.5 flex-shrink-0">
                  <span>검색</span>
                </button>
              </div>
            </div>

            <!-- 인기 검색어 칩 -->
            <div class="flex flex-wrap items-center gap-1.5 pt-1">
              <span class="text-xs font-bold text-blue-200 mr-1">🔥 수능 빈출 핫 키워드:</span>
              ${hotKeywords.map(k => `
                <button data-hot-word="${k}" class="btn-hot-word px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-xs transition">
                  ${k}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- 2. 최근 검색어 바 -->
          ${this.recentDictSearches && this.recentDictSearches.length > 0 ? `
            <div class="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                <span class="text-xs font-bold text-slate-400 flex-shrink-0">🕒 최근 검색:</span>
                ${this.recentDictSearches.map(rw => `
                  <span class="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200">
                    <button class="btn-recent-search-word hover:text-blue-600" data-search-term="${rw}">${rw}</button>
                    <button class="btn-del-recent-search text-slate-400 hover:text-rose-500" data-del-term="${rw}">×</button>
                  </span>
                `).join('')}
              </div>
              <button id="btn-clear-all-recent" class="text-[11px] font-bold text-slate-400 hover:text-rose-500 flex-shrink-0">기록 삭제</button>
            </div>
          ` : ''}

          <!-- 3. 검색 결과 또는 내장 사전 색인 브라우저 영역 -->
          ${!q ? `
            <!-- 검색어 없을 때: A~Z 알파벳 색인 내장 사전 브라우저 -->
            <div class="space-y-6">
              <!-- 알파벳 색인 네비게이션 탭 -->
              <div class="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-3">
                <div class="flex items-center justify-between">
                  <h3 class="text-sm font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
                    <span>🔤 알파벳별 내장 사전 둘러보기</span>
                    <span class="text-xs px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 font-bold">
                      ${activeAlpha === 'ALL' ? `전체 ${allBuiltinWords.length}단어` : `'${activeAlpha}' 시작 ${browseList.length}단어`}
                    </span>
                  </h3>
                  <span class="text-xs text-slate-400">원하는 글자를 클릭하면 해당 어휘 목록이 나타납니다.</span>
                </div>

                <!-- 알파벳 필터 버튼 목록 -->
                <div class="flex flex-wrap items-center gap-1.5 pt-1">
                  ${alphabetList.map(alpha => `
                    <button data-dict-alpha="${alpha}" class="btn-dict-alpha px-3 py-1.5 rounded-xl text-xs font-bold transition ${activeAlpha === alpha ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}">
                      ${alpha === 'ALL' ? '전체보기' : alpha}
                    </button>
                  `).join('')}
                </div>
              </div>

              <!-- 브라우징 단어 카드 그리드 -->
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <div class="text-xs font-bold text-slate-500 dark:text-slate-400">
                    <span>총 <strong>${browseList.length}</strong>개 단어 중 <strong>${(currentDictPage - 1) * dictPageSize + 1} ~ ${Math.min(currentDictPage * dictPageSize, browseList.length)}</strong> 표시</span>
                  </div>
                  <div class="text-xs font-bold text-slate-400">
                    페이지 ${currentDictPage} / ${totalDictPages}
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  ${paginatedBrowseWords.map(w => this.renderDictDetailedCardHTML(w)).join('')}
                </div>

                <!-- 사전 브라우징 페이지네이션 -->
                ${totalDictPages > 1 ? `
                  <div class="flex items-center justify-center gap-2 pt-6">
                    <button id="btn-dict-prev-page" class="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 disabled:opacity-40 transition" ${currentDictPage === 1 ? 'disabled' : ''}>
                      ← 이전
                    </button>
                    <div class="flex items-center gap-1">
                      ${Array.from({ length: Math.min(7, totalDictPages) }, (_, i) => {
                        let pageNum;
                        if (totalDictPages <= 7) {
                          pageNum = i + 1;
                        } else if (currentDictPage <= 4) {
                          pageNum = i + 1;
                        } else if (currentDictPage >= totalDictPages - 3) {
                          pageNum = totalDictPages - 6 + i;
                        } else {
                          pageNum = currentDictPage - 3 + i;
                        }
                        return `
                          <button data-dict-goto-page="${pageNum}" class="btn-dict-page w-8 h-8 rounded-xl text-xs font-bold transition ${currentDictPage === pageNum ? 'bg-blue-600 text-white shadow' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'}">
                            ${pageNum}
                          </button>
                        `;
                      }).join('')}
                    </div>
                    <button id="btn-dict-next-page" class="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 disabled:opacity-40 transition" ${currentDictPage === totalDictPages ? 'disabled' : ''}>
                      다음 →
                    </button>
                  </div>
                ` : ''}
              </div>
            </div>
          ` : matchedList.length === 0 ? `
            <!-- 내장 어휘 없음 -> 실시간 온라인 사전 검색 로딩 컨테이너 -->
            <div id="live-dict-result-wrapper" class="space-y-4">
              <div class="bg-white dark:bg-slate-800 rounded-3xl p-10 border border-slate-100 dark:border-slate-700 text-center space-y-4 shadow-sm">
                <div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-1">
                  <svg class="w-7 h-7 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                </div>
                <h3 class="text-lg font-extrabold text-slate-800 dark:text-white">‘${q}’ 실시간 글로벌 온라인 사전 검색 중...</h3>
                <p class="text-xs text-slate-400 max-w-md mx-auto">
                  내장 어휘에 등록되지 않은 단어로, Free Dictionary API 및 실시간 번역 네트워크를 통해 원어민 발음, 품사별 뜻, 예문, 유의어를 실시간으로 조회하고 있습니다.
                </p>
              </div>
            </div>
          ` : `
            <!-- 내장 검색 결과 리스트 -->
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <h2 class="text-base font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
                  <span>내장 어휘 검색 결과</span>
                  <span class="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 text-xs font-black">${matchedList.length}건</span>
                </h2>
                <div class="flex items-center gap-2 text-xs">
                  <a href="https://en.dict.naver.com/#/search?query=${encodeURIComponent(q)}" target="_blank" class="text-emerald-600 dark:text-emerald-400 font-bold hover:underline">
                    N 네이버사전 전체보기 ↗
                  </a>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${matchedList.map(w => this.renderDictDetailedCardHTML(w)).join('')}
              </div>

              <!-- 실시간 온라인 사전 추가 조회 옵션 배너 -->
              <div class="mt-6 p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-800/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div class="flex items-center gap-2 text-xs text-indigo-900 dark:text-indigo-200">
                  <span class="text-base">🌐</span>
                  <span>글로벌 실시간 영영/영한 사전의 상세 원문과 추가 유의어를 확인하시겠습니까?</span>
                </div>
                <button id="btn-fetch-live-online-dict" data-search-query="${q}" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow transition flex items-center gap-1.5 flex-shrink-0">
                  <span>🌐 실시간 글로벌 사전 조회</span>
                </button>
              </div>
              <div id="live-online-dict-container" class="mt-4"></div>
            </div>
          `}
        </div>
      `;

      // 이벤트 바인딩
      const searchInput = document.getElementById('input-dictionary-search');
      const submitBtn = document.getElementById('btn-submit-dict-search');
      const clearBtn = document.getElementById('btn-clear-dict-search');

      const executeSearch = (term) => {
        const trimmed = (term || '').trim();
        if (!trimmed) return;
        this.dictSearchQuery = trimmed;
        
        // 최근 검색어 등록
        if (!this.recentDictSearches.includes(trimmed)) {
          this.recentDictSearches.unshift(trimmed);
          if (this.recentDictSearches.length > 10) this.recentDictSearches.pop();
          localStorage.setItem('vq_recent_searches', JSON.stringify(this.recentDictSearches));
        }
        this.render();
      };

      if (submitBtn && searchInput) {
        submitBtn.onclick = () => executeSearch(searchInput.value);
        searchInput.onkeydown = (e) => {
          if (e.key === 'Enter') executeSearch(searchInput.value);
        };
      }

      if (clearBtn) {
        clearBtn.onclick = () => {
          this.dictSearchQuery = '';
          this.render();
        };
      }

      // 알파벳 색인 필터 버튼 이벤트
      container.querySelectorAll('.btn-dict-alpha').forEach(btn => {
        btn.onclick = () => {
          this.dictAlphaFilter = btn.getAttribute('data-dict-alpha');
          this.dictPage = 1;
          this.render();
        };
      });

      // 사전 브라우징 페이지네이션 이벤트
      const prevPageBtn = document.getElementById('btn-dict-prev-page');
      if (prevPageBtn) {
        prevPageBtn.onclick = () => {
          if (this.dictPage > 1) {
            this.dictPage--;
            this.render();
          }
        };
      }

      const nextPageBtn = document.getElementById('btn-dict-next-page');
      if (nextPageBtn) {
        nextPageBtn.onclick = () => {
          if (this.dictPage < totalDictPages) {
            this.dictPage++;
            this.render();
          }
        };
      }

      container.querySelectorAll('.btn-dict-page').forEach(btn => {
        btn.onclick = () => {
          this.dictPage = parseInt(btn.getAttribute('data-dict-goto-page'), 10) || 1;
          this.render();
        };
      });

      container.querySelectorAll('.btn-hot-word').forEach(btn => {
        btn.onclick = () => executeSearch(btn.getAttribute('data-hot-word'));
      });

      container.querySelectorAll('.btn-recent-search-word').forEach(btn => {
        btn.onclick = () => executeSearch(btn.getAttribute('data-search-term'));
      });

      container.querySelectorAll('.btn-del-recent-search').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const term = btn.getAttribute('data-del-term');
          this.recentDictSearches = this.recentDictSearches.filter(t => t !== term);
          localStorage.setItem('vq_recent_searches', JSON.stringify(this.recentDictSearches));
          this.render();
        };
      });

      const clearAllRecentBtn = document.getElementById('btn-clear-all-recent');
      if (clearAllRecentBtn) {
        clearAllRecentBtn.onclick = () => {
          this.recentDictSearches = [];
          localStorage.setItem('vq_recent_searches', JSON.stringify([]));
          this.render();
        };
      }

      // 카드 액션 이벤트 바인딩 (TTS, 북마크, 단어장 저장 등)
      this.bindDictCardActions(container);

      // 내장 검색 결과가 0건인 경우 -> 자동으로 실시간 온라인 사전 호출
      if (q && matchedList.length === 0) {
        this.fetchAndRenderLiveOnlineDictionary(q, 'live-dict-result-wrapper');
      }

      // 수동 온라인 사전 검색 버튼 이벤트
      const liveBtn = document.getElementById('btn-fetch-live-online-dict');
      if (liveBtn) {
        liveBtn.onclick = () => {
          liveBtn.disabled = true;
          liveBtn.innerHTML = '<span>⏳ 실시간 조회 중...</span>';
          this.fetchAndRenderLiveOnlineDictionary(q, 'live-online-dict-container');
        };
      }
    }


    async fetchAndRenderLiveOnlineDictionary(query, targetContainerId) {
      const targetEl = document.getElementById(targetContainerId);
      if (!targetEl) return;

      try {
        const liveResult = await dictionary.searchWord(query);
        if (liveResult) {
          targetEl.innerHTML = this.renderOnlineDictResultHTML(liveResult, query);
          this.bindDictCardActions(targetEl);
        } else {
          targetEl.innerHTML = this.renderOnlineDictNotFoundHTML(query);
          this.bindDictCardActions(targetEl);
        }
      } catch (err) {
        console.warn('Live dictionary search error:', err);
        targetEl.innerHTML = this.renderOnlineDictNotFoundHTML(query);
        this.bindDictCardActions(targetEl);
      }
    }

    renderOnlineDictResultHTML(result, query) {
      const stringifiedWord = JSON.stringify(result).replace(/'/g, "&apos;");
      const meanings = result.meanings || [];
      const synonyms = result.synonyms || [];
      const antonyms = result.antonyms || [];

      return `
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border-2 border-blue-500/30 dark:border-blue-500/40 shadow-xl space-y-6 animate-pop">
          <!-- 상단 뱃지 & 표제어 -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700">
            <div class="space-y-1.5">
              <div class="flex items-center gap-2">
                <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 text-xs font-black border border-emerald-200/60 dark:border-emerald-800/60">
                  <span>🌐 실시간 글로벌 온라인 사전 검색 결과</span>
                </span>
                <span class="text-[10px] text-slate-400 font-mono font-bold">Free Dictionary API</span>
              </div>
              <div class="flex items-baseline gap-3 flex-wrap">
                <h2 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">${result.word}</h2>
                <span class="text-base font-mono text-blue-600 dark:text-blue-400 font-bold">${result.phonetic || ''}</span>
                ${this.getPosBadgeHTML(result.pos)}
              </div>
            </div>

            <!-- 발음 오디오 및 외부 사전 연결 -->
            <div class="flex items-center gap-2 flex-wrap">
              <button class="btn-online-audio px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-md transition flex items-center gap-1.5" data-word="${result.word}" data-audio="${result.audioUrl || ''}">
                <span>🔊 원어민 발음 듣기</span>
              </button>
              <a href="https://en.dict.naver.com/#/search?query=${encodeURIComponent(result.word)}" target="_blank" class="px-3 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-700 hover:bg-emerald-50 text-slate-700 dark:text-slate-200 hover:text-emerald-600 text-xs font-bold transition flex items-center gap-1">
                <span>📗 네이버사전 ↗</span>
              </a>
            </div>
          </div>

          <!-- 한국어 번역 뜻 및 대표 정의 -->
          <div class="p-5 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-900 border border-blue-100 dark:border-slate-700 space-y-1.5">
            <span class="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wider">주요 의미 (Definition)</span>
            <div class="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              ${result.meaning}
            </div>
            ${result.primaryDefinition && result.primaryDefinition !== result.meaning ? `
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                ${result.primaryDefinition}
              </p>
            ` : ''}
          </div>

          <!-- 품사별 상세 정의 및 예문 -->
          ${meanings.length > 0 ? `
            <div class="space-y-4">
              <h3 class="text-sm font-extrabold text-slate-800 dark:text-white flex items-center gap-1.5">
                <span>📚 품사별 상세 영영 정의 & 실전 예문</span>
              </h3>
              <div class="grid grid-cols-1 gap-3">
                ${meanings.map(m => `
                  <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 space-y-2">
                    <div class="flex items-center gap-2">
                      <span class="px-2 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold">${m.partOfSpeech}</span>
                    </div>
                    <ul class="space-y-2 text-xs">
                      ${m.definitions.map((def, idx) => `
                        <li class="space-y-1">
                          <div class="font-bold text-slate-800 dark:text-slate-200">
                            <span class="text-blue-600 font-mono mr-1">${idx + 1}.</span> ${def.definition}
                          </div>
                          ${def.example ? `
                            <div class="pl-4 text-slate-500 dark:text-slate-400 italic bg-white/60 dark:bg-slate-800/60 p-2 rounded-xl border border-slate-100 dark:border-slate-800">
                              “${def.example}”
                            </div>
                          ` : ''}
                        </li>
                      `).join('')}
                    </ul>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- 유의어 및 반의어 태그 클라우드 -->
          ${synonyms.length > 0 || antonyms.length > 0 ? `
            <div class="p-4 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/40 space-y-2">
              ${synonyms.length > 0 ? `
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-xs font-extrabold text-purple-700 dark:text-purple-300 flex-shrink-0">🔗 유의어 (Synonyms):</span>
                  ${synonyms.map(s => `
                    <button class="btn-card-tts px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 text-purple-700 dark:text-purple-300 hover:bg-purple-600 hover:text-white text-xs font-bold transition flex items-center gap-1 shadow-xs border border-purple-200 dark:border-purple-800/60" data-word="${s}">
                      <span>${s}</span>
                      <span class="opacity-60 text-[10px]">🔊</span>
                    </button>
                  `).join('')}
                </div>
              ` : ''}

              ${antonyms.length > 0 ? `
                <div class="flex items-center gap-1.5 flex-wrap pt-1">
                  <span class="text-xs font-extrabold text-rose-600 dark:text-rose-400 flex-shrink-0">⚡ 반의어 (Antonyms):</span>
                  ${antonyms.map(a => `
                    <button class="btn-card-tts px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-300 hover:bg-rose-600 hover:text-white text-xs font-bold transition flex items-center gap-1 shadow-xs border border-rose-200 dark:border-rose-800/60" data-word="${a}">
                      <span>${a}</span>
                      <span class="opacity-60 text-[10px]">🔊</span>
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- 액션 툴바: 단어장 담기 & 플래시카드 즉시 암기 -->
          <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
            <div class="text-xs text-slate-400 font-medium">
              💡 실시간으로 찾은 단어를 나만의 단어장에 저장하거나 플래시카드로 바로 외워보세요.
            </div>
            <div class="flex items-center gap-2 w-full sm:w-auto">
              <button class="btn-dict-flashcard w-full sm:w-auto px-4 py-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 text-xs font-extrabold transition flex items-center justify-center gap-1.5" data-word='${stringifiedWord}'>
                <span>🗂️ 플래시카드로 바로 암기</span>
              </button>
              <button class="btn-dict-save-wb w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-md transition flex items-center justify-center gap-1.5 flex-shrink-0" data-word='${stringifiedWord}'>
                <span>⭐ 단어장에 담기</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    renderOnlineDictNotFoundHTML(query) {
      return `
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-10 border border-slate-100 dark:border-slate-700 text-center space-y-5 shadow-sm animate-pop">
          <div class="w-14 h-14 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-500 flex items-center justify-center mx-auto text-xl">
            💡
          </div>
          <div>
            <h3 class="text-lg font-bold text-slate-800 dark:text-white">‘${query}’에 대한 단어 정보를 찾지 못했습니다.</h3>
            <p class="text-xs text-slate-400 mt-1">철자가 올바른지 확인해 주시거나, 공인 외부 사전에서 직접 검색해 보세요.</p>
          </div>

          <div class="flex flex-wrap justify-center gap-2 pt-2">
            <a href="https://en.dict.naver.com/#/search?query=${encodeURIComponent(query)}" target="_blank" class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow transition flex items-center gap-1.5">
              <span>📗 네이버 영어사전에서 ‘${query}’ 찾기</span>
            </a>
            <a href="https://dic.daum.net/search.do?q=${encodeURIComponent(query)}" target="_blank" class="px-4 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold shadow transition flex items-center gap-1.5">
              <span>📙 다음 어학사전에서 찾기</span>
            </a>
            <a href="https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(query)}" target="_blank" class="px-4 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-800 text-white text-xs font-bold shadow transition flex items-center gap-1.5">
              <span>📘 Cambridge 영영사전</span>
            </a>
          </div>
        </div>
      `;
    }

    bindDictCardActions(container) {
      container.querySelectorAll('.btn-card-tts').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          tts.speak(btn.getAttribute('data-word'));
        };
      });

      container.querySelectorAll('.btn-online-audio').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const audioUrl = btn.getAttribute('data-audio');
          const word = btn.getAttribute('data-word');
          if (audioUrl) {
            const audio = new Audio(audioUrl);
            audio.play().catch(() => tts.speak(word));
          } else {
            tts.speak(word);
          }
        };
      });

      container.querySelectorAll('.btn-dict-save-wb').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          try {
            const wObj = JSON.parse(btn.getAttribute('data-word').replace(/&apos;/g, "'"));
            this.showSelectWordbookModal(wObj);
          } catch (err) {
            console.error('Save to wb error:', err);
          }
        };
      });

      container.querySelectorAll('.btn-dict-flashcard').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          try {
            const wObj = JSON.parse(btn.getAttribute('data-word').replace(/&apos;/g, "'"));
            this.startStudySession('flashcard', { type: 'customWordbook', words: [wObj] });
          } catch (err) {
            console.error('Flashcard start error:', err);
          }
        };
      });
    }

    // 사전 전용 상세 카드 렌더링
    renderDictDetailedCardHTML(w) {
      const isBookmarked = storage.isBookmarked(w.id);
      const synonymsList = w.synonyms && w.synonyms.length > 0 ? w.synonyms : [];
      const koreanTipText = w.koreanTip || '';
      const stringifiedWord = JSON.stringify(w).replace(/'/g, "&apos;");

      return `
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-baseline gap-3 flex-wrap">
              <h3 class="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">${w.word}</h3>
              <span class="text-sm font-mono text-slate-400 dark:text-slate-500 font-semibold">${w.phonetic || ''}</span>
              ${this.getPosBadgeHTML(w.pos)}
            </div>

            <!-- 발음 및 북마크 액션 -->
            <div class="flex items-center gap-1.5 self-start sm:self-auto">
              <button class="btn-card-tts px-3.5 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 hover:bg-blue-100 text-xs font-extrabold transition flex items-center gap-1" data-word="${w.word}">
                <span>🔊 원어민 발음</span>
              </button>
              <a href="https://en.dict.naver.com/#/search?query=${encodeURIComponent(w.word)}" target="_blank" class="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-emerald-50 text-slate-600 hover:text-emerald-600 text-xs font-bold transition">
                <span>N 네이버사전 ↗</span>
              </a>
            </div>
          </div>

          <!-- 한국어 뜻 풀이 -->
          <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
            <div class="text-base sm:text-lg font-extrabold text-slate-800 dark:text-slate-100">
              ${w.meaning}
            </div>
          </div>

          <!-- 한국어 뉘앙스 & 어원 팁 (있는 경우) -->
          ${koreanTipText ? `
            <div class="p-3.5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
              <span class="text-base flex-shrink-0">💡</span>
              <div>
                <strong class="font-extrabold block text-amber-950 dark:text-amber-100 mb-0.5">한국어 뉘앙스 & 어원 암기 팁</strong>
                <span>${koreanTipText}</span>
              </div>
            </div>
          ` : ''}

          <!-- 유의어 / 비슷한 단어 칩 -->
          ${synonymsList.length > 0 ? `
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-xs font-extrabold text-purple-600 dark:text-purple-400">🔗 비슷한 단어:</span>
              ${synonymsList.map(syn => `
                <button class="btn-card-tts px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-900/30 hover:bg-purple-100 text-purple-700 dark:text-purple-300 text-xs font-bold transition" data-word="${syn}">
                  ${syn} 🔊
                </button>
              `).join('')}
            </div>
          ` : ''}

          <!-- 실전 예문 & 한국어 번역 -->
          ${w.example ? `
            <div class="p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 space-y-1">
              <div class="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 leading-relaxed">
                "${w.example}"
              </div>
              ${w.exampleKo ? `
                <div class="text-xs text-slate-400 dark:text-slate-500 font-medium">
                  "${w.exampleKo}"
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- 하단 퀵 액션 버튼 바 -->
          <div class="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-700/60">
            <button class="btn-dict-save-wb px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-sm transition flex items-center gap-1" data-word='${stringifiedWord}'>
              <span>⭐ 나만의 단어장에 담기</span>
            </button>
          </div>
        </div>
      `;
    }

    // 2. AI 파일 / 지문 단어 분석기 탭
    renderDocAnalyzerTab(container) {
      container.innerHTML = `
        <div class="space-y-6">
          <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs font-bold mb-2">
              <span>스마트 어휘 분석기</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">파일 및 지문 단어/뜻 분석기</h1>
            <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">
              영어 본문, 시험 지문, 텍스트 파일을 업로드하면 <strong>핵심 단어와 뜻을 자동 분석하여 추출</strong>하고 단어장으로 즉시 생성합니다.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div id="drop-zone" class="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-purple-500 dark:hover:border-purple-400 rounded-3xl p-8 bg-white dark:bg-slate-800 flex flex-col items-center justify-center text-center cursor-pointer transition">
              <div class="w-16 h-16 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
              </div>
              <h3 class="text-base font-bold text-slate-800 dark:text-white mb-1">문서/텍스트 파일 끌어다 놓기</h3>
              <p class="text-xs text-slate-400 mb-4">지원 형식: .txt, .csv, .json, .md 등</p>
              <input type="file" id="file-analyzer-input" accept=".txt,.csv,.json,.md" class="hidden">
              <button id="btn-browse-file" class="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-md transition">
                내 컴퓨터에서 파일 선택
              </button>
            </div>

            <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col justify-between space-y-4">
              <div>
                <h3 class="text-base font-bold text-slate-800 dark:text-white mb-1">또는 영어 지문 직접 붙여넣기</h3>
                <p class="text-xs text-slate-400 mb-3">수능/모의고사 본문, 뉴스 기사, 교과서 지문을 붙여넣으세요.</p>
                <textarea id="passage-text-input" rows="5" placeholder="예: Artificial intelligence and generative models are transforming modern art and scientific breakthroughs worldwide..." class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-xs font-sans text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-purple-500"></textarea>
              </div>
              <button id="btn-analyze-text" class="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center gap-2">
                <span>⚡ 핵심 단어 및 뜻 자동 분석하기</span>
              </button>
            </div>
          </div>

          <div id="analyzer-result-container">
            ${this.renderExtractedWordsListHTML()}
          </div>
        </div>
      `;

      const fileInput = document.getElementById('file-analyzer-input');
      const dropZone = document.getElementById('drop-zone');
      const browseBtn = document.getElementById('btn-browse-file');
      const analyzeTextBtn = document.getElementById('btn-analyze-text');
      const passageInput = document.getElementById('passage-text-input');

      browseBtn.onclick = () => fileInput.click();
      dropZone.onclick = (e) => { if (e.target !== browseBtn) fileInput.click(); };

      dropZone.ondragover = (e) => { e.preventDefault(); dropZone.classList.add('border-purple-500', 'bg-purple-50/20'); };
      dropZone.ondragleave = () => { dropZone.classList.remove('border-purple-500', 'bg-purple-50/20'); };
      dropZone.ondrop = (e) => {
        e.preventDefault();
        dropZone.classList.remove('border-purple-500', 'bg-purple-50/20');
        if (e.dataTransfer.files.length > 0) this.handleFileUpload(e.dataTransfer.files[0]);
      };

      fileInput.onchange = (e) => {
        if (e.target.files.length > 0) this.handleFileUpload(e.target.files[0]);
      };

      analyzeTextBtn.onclick = () => {
        const text = passageInput.value.trim();
        if (!text) { alert('분석할 영어 지문을 입력해 주세요.'); return; }
        this.runWordAnalysis(text, '지문 분석 단어장');
      };

      this.bindAnalyzerActions(container);
    }

    handleFileUpload(file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target.result;
        const fileName = file.name.replace(/\.[^/.]+$/, '');
        this.runWordAnalysis(content, `${fileName} 단어장`);
      };
      reader.readAsText(file);
    }

    async runWordAnalysis(rawText, defaultTitle) {
      const resultContainer = document.getElementById('analyzer-result-container');
      if (resultContainer) {
        resultContainer.innerHTML = `
          <div class="py-16 text-center bg-white dark:bg-slate-800 rounded-3xl border border-purple-100 dark:border-purple-900/40 shadow-sm space-y-4 animate-pulse">
            <div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 mb-1">
              <svg class="w-7 h-7 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-extrabold text-slate-800 dark:text-white">지문 핵심 어휘 분석 및 한국어 뜻 매칭 중...</h3>
            <p class="text-xs text-slate-400 max-w-md mx-auto">
              추출된 영단어들의 품사, 발음기호 및 정확한 한글 해석(뜻)을 내장 사전 및 글로벌 번역 네트워크를 통해 실시간으로 변환하고 있습니다.
            </p>
          </div>
        `;
      }

      // 텍스트 토큰화 (단어 추출)
      const rawTokens = rawText.toLowerCase().match(/\b[a-z]{2,}\b/g) || [];
      const freqMap = new Map();

      rawTokens.forEach(token => {
        if (!STOP_WORDS.has(token) && token.length >= 2) {
          freqMap.set(token, (freqMap.get(token) || 0) + 1);
        }
      });

      const sortedWords = Array.from(freqMap.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 40);

      if (sortedWords.length === 0) {
        this.extractedWords = [];
        this.render();
        this.showToast('분석 가능한 영어 단어를 찾지 못했습니다.');
        return;
      }

      const allCurric = getAllCurriculumWords();
      const analyzedList = [];

      for (const [w, freq] of sortedWords) {
        let meaning = '';
        let pos = 'n.';
        let phonetic = '';
        let example = '';

        // 1. 내장 사전 확인 (0ms)
        if (ESSENTIAL_DICT_KO[w]) {
          meaning = ESSENTIAL_DICT_KO[w].meaning;
          pos = ESSENTIAL_DICT_KO[w].pos || 'n.';
          phonetic = ESSENTIAL_DICT_KO[w].phonetic || '';
          example = ESSENTIAL_DICT_KO[w].example || '';
        } else {
          // 2. 교과서 및 수능 100선 어휘 확인
          const match = allCurric.find(item => item.word.toLowerCase() === w);
          if (match) {
            meaning = match.meaning;
            pos = match.pos || 'n.';
            phonetic = match.phonetic || '';
            example = match.example || '';
          } else {
            // 3. 실시간 온라인 글로벌 사전 & 번역 서비스 호출
            try {
              const onlineRes = await dictionary.searchWord(w);
              if (onlineRes) {
                meaning = onlineRes.koreanMeaning || (onlineRes.meanings && onlineRes.meanings[0]?.definitions[0]?.definition) || '';
                pos = onlineRes.partOfSpeech || 'n.';
                phonetic = onlineRes.phonetic || '';
                example = onlineRes.example || (onlineRes.meanings && onlineRes.meanings[0]?.definitions[0]?.example) || '';
                
                // 내장 사전에 캐싱하여 다음 조회 속도 극대화
                if (meaning) {
                  ESSENTIAL_DICT_KO[w] = { meaning, pos, phonetic, example };
                }
              }
            } catch (e) {
              console.warn('Word translation fallback error for:', w, e);
            }

            // 4. 번역 API로 최종 한국어 뜻 획득 시도
            if (!meaning) {
              try {
                const transUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(w)}&langpair=en|ko`;
                const resp = await fetch(transUrl);
                if (resp.ok) {
                  const data = await resp.json();
                  const transText = data.responseData?.translatedText;
                  if (transText && transText.toLowerCase() !== w) {
                    meaning = transText;
                    ESSENTIAL_DICT_KO[w] = { meaning, pos: 'n.', phonetic: '', example: '' };
                  }
                }
              } catch (e) {}
            }
          }
        }

        // 기본 번역 값 보정
        if (!meaning) {
          meaning = `${w} (단어 검색 필요)`;
        }

        analyzedList.push({
          id: 'ext_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 3),
          word: w,
          meaning: meaning,
          pos: pos,
          phonetic: phonetic,
          example: example,
          frequency: freq
        });
      }

      this.extractedWords = analyzedList;
      this.extractedTitle = defaultTitle;
      this.render();
      this.showToast(`${this.extractedWords.length}개의 핵심 어휘와 한국어 뜻이 완벽하게 분석되었습니다!`);
    }


    renderExtractedWordsListHTML() {
      if (!this.extractedWords || this.extractedWords.length === 0) {
        return `
          <div class="py-16 text-center text-slate-400 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
            <svg class="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            <p class="font-bold">파일을 업로드하거나 지문을 입력하면 분석 결과가 이곳에 표시됩니다.</p>
          </div>
        `;
      }

      return `
        <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-5 animate-pop">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 class="text-xl font-black text-slate-800 dark:text-white">분석된 핵심 단어 (${this.extractedWords.length}개)</h2>
              <p class="text-xs text-slate-400 mt-0.5">단어장으로 생성하거나 퀴즈를 바로 시작하세요.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button id="btn-create-extracted-wb" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md transition">
                ➕ 새 단어장으로 저장
              </button>
              <button id="btn-study-extracted-quiz" class="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-md transition">
                🎯 이 단어로 퀴즈 풀기
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[550px] overflow-y-auto pr-1">
            ${this.extractedWords.map(item => `
              <div class="p-4 rounded-2xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 flex items-start justify-between gap-3">
                <div class="space-y-1">
                  <div class="flex items-baseline gap-2">
                    <span class="font-extrabold text-base text-slate-800 dark:text-white">${item.word}</span>
                    <span class="px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300 text-[10px] font-bold">${item.pos || 'n.'}</span>
                    <span class="text-[10px] text-slate-400 font-mono">출현 ${item.frequency}회</span>
                  </div>
                  <p class="text-xs font-bold text-slate-600 dark:text-slate-300">${item.meaning}</p>
                </div>
                <button class="btn-card-tts p-1.5 text-slate-400 hover:text-blue-600" data-word="${item.word}">🔊</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    bindAnalyzerActions(container) {
      const createWbBtn = document.getElementById('btn-create-extracted-wb');
      const studyQuizBtn = document.getElementById('btn-study-extracted-quiz');

      if (createWbBtn) {
        createWbBtn.onclick = () => {
          const title = prompt('새로 생성할 단어장 이름을 입력하세요:', this.extractedTitle || '추출 단어장');
          if (title) {
            const newWb = storage.createWordbook(title, '파일/지문 분석을 통해 자동 추출된 단어장', '#8B5CF6', this.extractedWords);
            this.selectedWordbookId = newWb.id;
            this.showToast(`"${title}" 단어장이 성공적으로 생성되었습니다!`);
            this.switchTab('my-wordbooks');
          }
        };
      }

      if (studyQuizBtn) {
        studyQuizBtn.onclick = () => {
          this.activeStudyMode = 'multipleChoice';
          const engine = new QuizEngine(this.extractedWords);
          const items = engine.generateMultipleChoiceQuiz(10);
          this.activeStudySession = { items, currentIndex: 0, correctCount: 0, wrongCount: 0, isFlipped: false, isAnswered: false };
          this.switchTab('study');
        };
      }

      container.querySelectorAll('.btn-card-tts').forEach(btn => {
        btn.onclick = () => tts.speak(btn.getAttribute('data-word'));
      });
    }

    // 3. 나만의 단어장 탭
    renderMyWordbooksTab(container) {
      const wordbooks = storage.getWordbooks();
      if (this.selectedWordbookId) {
        const wb = storage.getWordbookById(this.selectedWordbookId);
        if (wb) { this.renderWordbookDetailView(container, wb); return; }
        this.selectedWordbookId = null;
      }

      container.innerHTML = `
        <div class="space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <div>
              <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">나만의 단어장</h1>
              <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">단어를 직접 추가하거나 친구와 단어장을 공유하세요.</p>
            </div>
            <button id="btn-create-wordbook" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-sm shadow-md transition">
              + 새 단어장 만들기
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            ${wordbooks.map(wb => `
              <div class="wordbook-card bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700/80 custom-shadow cursor-pointer flex flex-col justify-between" data-wb-id="${wb.id}">
                <div>
                  <div class="flex items-center justify-between mb-3">
                    <div class="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-bold text-lg" style="background-color: ${wb.color || '#3B82F6'}">
                      ${wb.title.charAt(0)}
                    </div>
                    <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full text-xs font-bold">${wb.words.length}개 단어</span>
                  </div>
                  <h3 class="text-lg font-bold text-slate-800 dark:text-white mb-1.5">${wb.title}</h3>
                  <p class="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">${wb.description || '설명 없음'}</p>
                </div>
                <div class="pt-4 mt-5 border-t border-slate-100 dark:border-slate-700 flex justify-between text-xs">
                  <span class="text-slate-400">${new Date(wb.createdAt).toLocaleDateString()}</span>
                  <span class="text-blue-600 dark:text-blue-400 font-bold">열기 ➔</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      document.getElementById('btn-create-wordbook').onclick = () => this.showCreateWordbookModal();
      container.querySelectorAll('.wordbook-card').forEach(card => {
        card.onclick = () => { this.selectedWordbookId = card.getAttribute('data-wb-id'); this.render(); };
      });
    }

    renderWordbookDetailView(container, wb) {
      container.innerHTML = `
        <div class="space-y-6">
          <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <button id="btn-back-wordbooks" class="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 mb-4 block">
              ⬅ 전체 단어장 목록으로
            </button>
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div class="flex items-center gap-4">
                <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-extrabold text-2xl shadow" style="background-color: ${wb.color || '#3B82F6'}">
                  ${wb.title.charAt(0)}
                </div>
                <div>
                  <h1 class="text-2xl font-extrabold text-slate-800 dark:text-white">${wb.title}</h1>
                  <p class="text-sm text-slate-500 dark:text-slate-400 mt-0.5">${wb.description || ''} (총 ${wb.words.length}개 단어)</p>
                </div>
              </div>
              <div class="flex flex-wrap gap-2">
                <button id="btn-share-wb" class="px-4 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-2xl font-bold text-xs">🔗 공유 (QR/링크)</button>
                <button id="btn-bulk-import-wb" class="px-4 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-2xl font-bold text-xs">📋 텍스트 일괄 추가</button>
                <button id="btn-add-single-word" class="px-4 py-2.5 bg-blue-600 text-white rounded-2xl font-bold text-xs shadow">+ 단어 추가</button>
                <button id="btn-delete-wb" class="p-2.5 text-rose-500 rounded-2xl hover:bg-rose-50 transition" title="삭제">🗑️</button>
              </div>
            </div>
          </div>

          ${wb.words.length > 0 ? `
            <div class="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 text-white shadow-lg flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h3 class="text-xl font-bold">이 단어장으로 학습 시작</h3>
                <p class="text-sm text-blue-100 mt-1">플래시카드 또는 퀴즈로 암기하세요.</p>
              </div>
              <div class="flex gap-2">
                <button id="btn-study-wb-flashcard" class="px-5 py-2.5 bg-white text-blue-600 rounded-2xl font-bold text-sm shadow">플래시카드</button>
                <button id="btn-study-wb-quiz" class="px-5 py-2.5 bg-blue-500/40 border border-white/30 text-white rounded-2xl font-bold text-sm">퀴즈 풀기</button>
              </div>
            </div>
          ` : ''}

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${wb.words.map(w => `
              <div class="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-100 dark:border-slate-700 custom-shadow flex flex-col justify-between">
                <div>
                  <div class="flex justify-between items-start mb-2">
                    <div class="flex items-baseline gap-2">
                      <h3 class="text-xl font-extrabold text-slate-800 dark:text-white">${w.word}</h3>
                      <span class="text-xs font-mono text-slate-400">${w.phonetic || ''}</span>
                    </div>
                    <div class="flex gap-1">
                      <button class="btn-card-tts p-1 text-slate-400" data-word="${w.word}">🔊</button>
                      <button class="btn-delete-wb-word p-1 text-rose-400" data-word-id="${w.id}">❌</button>
                    </div>
                  </div>
                  <div class="text-base font-bold text-slate-700 dark:text-slate-200 mb-2">${w.meaning}</div>
                  ${w.example ? `<p class="text-xs text-slate-500">${w.example}</p>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      document.getElementById('btn-back-wordbooks').onclick = () => { this.selectedWordbookId = null; this.render(); };
      document.getElementById('btn-share-wb').onclick = () => this.showShareModal(wb);
      document.getElementById('btn-bulk-import-wb').onclick = () => this.showBulkImportModal(wb.id);
      document.getElementById('btn-add-single-word').onclick = () => this.showAddWordModal(wb.id);
      document.getElementById('btn-delete-wb').onclick = () => {
        if (confirm('이 단어장을 삭제하시겠습니까?')) {
          storage.deleteWordbook(wb.id);
          this.selectedWordbookId = null;
          this.showToast('단어장이 삭제되었습니다.');
          this.render();
        }
      };
      if (document.getElementById('btn-study-wb-flashcard')) {
        document.getElementById('btn-study-wb-flashcard').onclick = () => this.startStudySession('flashcard', { type: 'customWordbook', wbId: wb.id });
        document.getElementById('btn-study-wb-quiz').onclick = () => this.startStudySession('multipleChoice', { type: 'customWordbook', wbId: wb.id });
      }
      container.querySelectorAll('.btn-card-tts').forEach(btn => {
        btn.onclick = () => tts.speak(btn.getAttribute('data-word'));
      });
      container.querySelectorAll('.btn-delete-wb-word').forEach(btn => {
        btn.onclick = () => {
          storage.removeWordFromWordbook(wb.id, btn.getAttribute('data-word-id'));
          this.showToast('단어가 삭제되었습니다.');
          this.render();
        };
      });
    }

    showCreateWordbookModal() {
      const modal = document.getElementById('modal-container');
      modal.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
          <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 dark:border-slate-700">
            <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-4">새 단어장 만들기</h3>
            <form id="form-create-wb" class="space-y-4">
              <input id="in-wb-title" type="text" required placeholder="단어장 이름 (예: 2학기 중간고사 어휘)" class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm outline-none">
              <input id="in-wb-desc" type="text" placeholder="설명 (선택)" class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm outline-none">
              <div class="flex gap-3 pt-3">
                <button type="button" id="btn-close-modal" class="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-bold">취소</button>
                <button type="submit" class="flex-1 py-3 rounded-xl bg-blue-600 text-white text-sm font-bold shadow-md">생성하기</button>
              </div>
            </form>
          </div>
        </div>
      `;
      document.getElementById('btn-close-modal').onclick = () => modal.innerHTML = '';
      document.getElementById('form-create-wb').onsubmit = (e) => {
        e.preventDefault();
        const title = document.getElementById('in-wb-title').value;
        const desc = document.getElementById('in-wb-desc').value;
        const newWb = storage.createWordbook(title, desc);
        modal.innerHTML = '';
        this.selectedWordbookId = newWb.id;
        this.showToast('새 단어장이 생성되었습니다.');
        this.render();
      };
    }

    showBulkImportModal(wbId) {
      const modal = document.getElementById('modal-container');
      modal.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
          <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 dark:border-slate-700">
            <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-2">텍스트 대량 단어 붙여넣기</h3>
            <p class="text-xs text-blue-600 dark:text-blue-400 mb-3">예: <code>apple - 사과</code> 또는 <code>banana : 바나나</code></p>
            <textarea id="in-bulk-text" rows="8" placeholder="단어와 뜻을 붙여넣으세요..." class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-sm font-mono outline-none mb-4"></textarea>
            <div class="flex gap-3">
              <button type="button" id="btn-close-modal" class="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-bold">취소</button>
              <button id="btn-submit-bulk" class="flex-1 py-3 rounded-xl bg-blue-600 text-white text-sm font-bold shadow-md">일괄 등록</button>
            </div>
          </div>
        </div>
      `;
      document.getElementById('btn-close-modal').onclick = () => modal.innerHTML = '';
      document.getElementById('btn-submit-bulk').onclick = () => {
        const text = document.getElementById('in-bulk-text').value;
        const parsed = sharing.parseBulkText(text);
        if (parsed.length === 0) { alert('인식할 수 있는 단어가 없습니다.'); return; }
        const count = storage.addMultipleWordsToWordbook(wbId, parsed);
        modal.innerHTML = '';
        this.showToast(`${count}개 단어가 일괄 등록되었습니다!`);
        this.render();
      };
    }

    showAddWordModal(wbId) {
      const modal = document.getElementById('modal-container');
      modal.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
          <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 dark:border-slate-700">
            <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-4">단어 직접 추가</h3>
            <form id="form-add-single" class="space-y-3">
              <input id="in-word" type="text" required placeholder="영단어 *" class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm outline-none">
              <input id="in-meaning" type="text" required placeholder="한글 뜻 *" class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm outline-none">
              <input id="in-example" type="text" placeholder="예문 (선택)" class="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm outline-none">
              <div class="flex gap-3 pt-3">
                <button type="button" id="btn-close-modal" class="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-bold">취소</button>
                <button type="submit" class="flex-1 py-3 rounded-xl bg-blue-600 text-white text-sm font-bold shadow-md">추가하기</button>
              </div>
            </form>
          </div>
        </div>
      `;
      document.getElementById('btn-close-modal').onclick = () => modal.innerHTML = '';
      document.getElementById('form-add-single').onsubmit = (e) => {
        e.preventDefault();
        const word = document.getElementById('in-word').value;
        const meaning = document.getElementById('in-meaning').value;
        const example = document.getElementById('in-example').value;
        storage.addWordToWordbook(wbId, { word, meaning, example });
        modal.innerHTML = '';
        this.showToast(`"${word}" 추가 완료!`);
        this.render();
      };
    }

    showShareModal(wb) {
      const shareLink = sharing.generateShareLink(wb);
      const modal = document.getElementById('modal-container');
      modal.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
          <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 dark:border-slate-700 text-center">
            <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-2">단어장 공유하기</h3>
            <p class="text-xs text-slate-400 mb-4">QR 코드를 스캔하거나 링크를 복사하세요.</p>
            <div class="bg-slate-50 dark:bg-slate-900 p-4 rounded-3xl inline-block mb-4">
              <canvas id="qr-canvas"></canvas>
            </div>
            <div class="flex gap-2 mb-4">
              <input id="share-link-in" type="text" readonly value="${shareLink}" class="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs outline-none">
              <button id="btn-copy-link" class="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold">링크 복사</button>
            </div>
            <div class="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-700">
              <button id="btn-exp-csv" class="flex-1 py-2 bg-slate-100 dark:bg-slate-700 rounded-xl text-xs font-bold">CSV 내보내기</button>
              <button id="btn-exp-json" class="flex-1 py-2 bg-slate-100 dark:bg-slate-700 rounded-xl text-xs font-bold">JSON 백업</button>
              <button id="btn-close-modal" class="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold">닫기</button>
            </div>
          </div>
        </div>
      `;
      sharing.renderQRCodeToCanvas(document.getElementById('qr-canvas'), shareLink, 180);
      document.getElementById('btn-close-modal').onclick = () => modal.innerHTML = '';
      document.getElementById('btn-copy-link').onclick = () => {
        const inp = document.getElementById('share-link-in');
        inp.select();
        navigator.clipboard.writeText(shareLink).then(() => this.showToast('링크가 클립보드에 복사되었습니다!'));
      };
      document.getElementById('btn-exp-csv').onclick = () => sharing.exportToCSV(wb);
      document.getElementById('btn-exp-json').onclick = () => sharing.exportToJSON(wb);
    }

    showSelectWordbookModal(wordObj) {
      const wordbooks = storage.getWordbooks();
      const modal = document.getElementById('modal-container');
      modal.innerHTML = `
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop">
          <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-100 dark:border-slate-700">
            <h3 class="text-lg font-bold text-slate-800 dark:text-white mb-2">단어장에 담기</h3>
            <p class="text-xs text-blue-600 font-bold mb-4">${wordObj.word} : ${wordObj.meaning}</p>
            <div class="space-y-2 max-h-56 overflow-y-auto mb-4">
              ${wordbooks.map(wb => `
                <button data-wb-id="${wb.id}" class="btn-select-wb w-full text-left p-3 rounded-2xl border border-slate-100 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-700 text-xs font-bold flex justify-between items-center">
                  <span>${wb.title}</span>
                  <span class="text-slate-400 font-normal">${wb.words.length}단어</span>
                </button>
              `).join('')}
            </div>
            <button id="btn-close-modal" class="w-full py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold">닫기</button>
          </div>
        </div>
      `;
      document.getElementById('btn-close-modal').onclick = () => modal.innerHTML = '';
      modal.querySelectorAll('.btn-select-wb').forEach(btn => {
        btn.onclick = () => {
          storage.addWordToWordbook(btn.getAttribute('data-wb-id'), wordObj);
          modal.innerHTML = '';
          this.showToast(`"${wordObj.word}" 저장 완료!`);
        };
      });
    }

    // 4. 스마트 학습관 탭
    renderStudyTab(container) {
      if (this.activeStudySession) {
        if (this.activeStudyMode === 'flashcard') this.renderFlashcardSessionView(container);
        else if (this.activeStudyMode === 'multipleChoice' || this.activeStudyMode === 'cloze') this.renderChoiceQuizSessionView(container);
        else if (this.activeStudyMode === 'spelling') this.renderSpellingSessionView(container);
        return;
      }

      const wrongAnswers = storage.getWrongAnswers();
      const wordbooks = storage.getWordbooks();
      const totalCustomWords = wordbooks.reduce((acc, wb) => acc + (wb.words ? wb.words.length : 0), 0);

      container.innerHTML = `
        <div class="space-y-6">
          <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">스마트 학습관</h1>
            <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">수능 등급별 핵심 어휘, 오답노트 및 나만의 단어장으로 3D 플래시카드와 실전 퀴즈를 학습하세요.</p>
          </div>

          <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-bold text-slate-800 dark:text-white">1. 학습 범위 선택</h3>
              <span class="text-xs font-normal text-slate-500 dark:text-slate-400">학습할 단어 범위를 지정하세요</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <label class="cursor-pointer">
                <input type="radio" name="study-source" value="src_all_100" checked class="hidden peer">
                <div class="p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-700 peer-checked:border-blue-600 peer-checked:bg-blue-50/50 dark:peer-checked:bg-blue-900/20 transition h-full flex flex-col justify-between">
                  <div>
                    <span class="text-xs font-bold text-blue-600 dark:text-blue-400 block mb-1">🎲 랜덤 100선</span>
                    <span class="text-sm font-extrabold text-slate-800 dark:text-white block">100단어 전체 마스터</span>
                  </div>
                  <span class="text-[11px] text-slate-400 mt-2 block">10개 테마별 종합 학습</span>
                </div>
              </label>
              <label class="cursor-pointer">
                <input type="radio" name="study-source" value="src_cur_page" class="hidden peer">
                <div class="p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-700 peer-checked:border-emerald-600 peer-checked:bg-emerald-50/50 dark:peer-checked:bg-emerald-900/20 transition h-full flex flex-col justify-between">
                  <div>
                    <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400 block mb-1">📄 현재 선택 페이지</span>
                    <span class="text-sm font-extrabold text-slate-800 dark:text-white block">${this.currentPage}페이지 (10단어)</span>
                  </div>
                  <span class="text-[11px] text-slate-400 mt-2 block">단어 목록 탭의 현재 페이지</span>
                </div>
              </label>
              <label class="cursor-pointer">
                <input type="radio" name="study-source" value="source_wrongs" class="hidden peer" ${wrongAnswers.length === 0 ? 'disabled' : ''}>
                <div class="p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-700 peer-checked:border-rose-600 peer-checked:bg-rose-50/50 dark:peer-checked:bg-rose-900/20 transition h-full flex flex-col justify-between ${wrongAnswers.length === 0 ? 'opacity-40 cursor-not-allowed' : ''}">
                  <div>
                    <span class="text-xs font-bold text-rose-600 dark:text-rose-400 block mb-1">❌ 오답노트</span>
                    <span class="text-sm font-extrabold text-slate-800 dark:text-white block">오답 복습 (${wrongAnswers.length}개)</span>
                  </div>
                  <span class="text-[11px] text-slate-400 mt-2 block">${wrongAnswers.length > 0 ? '틀린 문제 완벽 재도전' : '오답이 없습니다'}</span>
                </div>
              </label>
              <label class="cursor-pointer">
                <input type="radio" name="study-source" value="src_custom_wb" class="hidden peer" ${totalCustomWords === 0 ? 'disabled' : ''}>
                <div class="p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-700 peer-checked:border-purple-600 peer-checked:bg-purple-50/50 dark:peer-checked:bg-purple-900/20 transition h-full flex flex-col justify-between ${totalCustomWords === 0 ? 'opacity-50 cursor-not-allowed' : ''}">
                  <div>
                    <div class="flex items-center justify-between mb-1">
                      <span class="text-xs font-bold text-purple-600 dark:text-purple-400">📁 나만의 단어장</span>
                      ${totalCustomWords > 0 ? `<span class="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 text-[10px] font-extrabold rounded-full">${totalCustomWords}단어</span>` : ''}
                    </div>
                    <span class="text-sm font-extrabold text-slate-800 dark:text-white block">
                      ${totalCustomWords > 0 ? '단어장 선택 학습' : '단어장 비어있음'}
                    </span>
                  </div>
                  ${wordbooks.length > 0 ? `
                    <div class="mt-2" onclick="event.stopPropagation();">
                      <select id="select-study-wordbook" class="w-full text-xs py-1.5 px-2 bg-white dark:bg-slate-800 border border-purple-200 dark:border-purple-700 rounded-xl text-slate-800 dark:text-slate-200 font-bold focus:outline-none focus:ring-2 focus:ring-purple-500">
                        ${wordbooks.length > 1 ? `<option value="all_wbs">⭐ 전체 단어장 (총 ${totalCustomWords}단어)</option>` : ''}
                        ${wordbooks.map(wb => `<option value="${wb.id}">${wb.title} (${wb.words ? wb.words.length : 0}단어)</option>`).join('')}
                      </select>
                    </div>
                  ` : `
                    <span class="text-[11px] text-slate-400 mt-2 block">나만의 단어장에 단어를 담아보세요</span>
                  `}
                </div>
              </label>
            </div>
          </div>

          <div class="space-y-4">
            <h3 class="text-base font-bold text-slate-800 dark:text-white">2. 학습 모드 선택</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 custom-shadow flex flex-col justify-between">
                <div>
                  <h4 class="text-lg font-bold text-slate-800 dark:text-white mb-1">3D 플래시카드</h4>
                  <p class="text-xs text-slate-500">망각곡선 기반 뒤집기 및 3단계 난이도 복습.</p>
                </div>
                <button class="btn-launch-mode w-full mt-4 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold shadow" data-mode="flashcard">시작하기</button>
              </div>
              <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 custom-shadow flex flex-col justify-between">
                <div>
                  <h4 class="text-lg font-bold text-slate-800 dark:text-white mb-1">4지선다 퀴즈</h4>
                  <p class="text-xs text-slate-500">영단어와 한글 뜻 객관식 연결.</p>
                </div>
                <button class="btn-launch-mode w-full mt-4 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow" data-mode="multipleChoice">시작하기</button>
              </div>
              <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 custom-shadow flex flex-col justify-between">
                <div>
                  <h4 class="text-lg font-bold text-slate-800 dark:text-white mb-1">스펠링 쓰기</h4>
                  <p class="text-xs text-slate-500">발음 듣고 직접 타이핑하여 암기.</p>
                </div>
                <button class="btn-launch-mode w-full mt-4 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow" data-mode="spelling">시작하기</button>
              </div>
              <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 custom-shadow flex flex-col justify-between">
                <div>
                  <h4 class="text-lg font-bold text-slate-800 dark:text-white mb-1">예문 빈칸 채우기</h4>
                  <p class="text-xs text-slate-500">실전 문맥 속 핵심 어휘 채우기.</p>
                </div>
                <button class="btn-launch-mode w-full mt-4 py-2.5 bg-amber-600 text-white rounded-xl text-xs font-bold shadow" data-mode="cloze">시작하기</button>
              </div>
            </div>
          </div>
        </div>
      `;

      const wbSelect = container.querySelector('#select-study-wordbook');
      if (wbSelect) {
        const checkWbRadio = () => {
          const radio = container.querySelector('input[value="src_custom_wb"]');
          if (radio) radio.checked = true;
        };
        wbSelect.addEventListener('change', checkWbRadio);
        wbSelect.addEventListener('click', (e) => {
          e.stopPropagation();
          checkWbRadio();
        });
      }

      container.querySelectorAll('.btn-launch-mode').forEach(btn => {
        btn.onclick = () => {
          const mode = btn.getAttribute('data-mode');
          const sel = document.querySelector('input[name="study-source"]:checked')?.value || 'src_all_100';
          let source = { type: 'random100', words: this.activeWordList };

          if (sel === 'src_cur_page') {
            const start = (this.currentPage - 1) * 10;
            source = { type: 'customWordbook', words: this.activeWordList.slice(start, start + 10) };
          } else if (sel === 'source_wrongs') {
            if (wrongAnswers.length === 0) {
              this.showToast('오답노트에 저장된 단어가 없습니다.');
              return;
            }
            source = { type: 'wrongs' };
          } else if (sel === 'src_custom_wb') {
            if (totalCustomWords === 0) {
              this.showToast('나만의 단어장에 저장된 단어가 없습니다.');
              return;
            }
            const selectEl = document.getElementById('select-study-wordbook');
            const wbId = selectEl ? selectEl.value : (wordbooks[0]?.id || null);
            if (wbId === 'all_wbs') {
              const allWbWords = wordbooks.flatMap(wb => wb.words || []);
              if (allWbWords.length === 0) {
                this.showToast('단어장에 저장된 단어가 없습니다.');
                return;
              }
              source = { type: 'customWordbook', words: allWbWords, wbId: 'all_wbs' };
            } else {
              const targetWb = storage.getWordbookById(wbId);
              if (!targetWb || !targetWb.words || targetWb.words.length === 0) {
                this.showToast('선택한 단어장에 단어가 없습니다.');
                return;
              }
              source = { type: 'customWordbook', words: targetWb.words, wbId: wbId };
            }
          }
          this.startStudySession(mode, source);
        };
      });
    }

    startStudySession(mode, source) {
      let wordPool = [];
      if (source.words && Array.isArray(source.words)) {
        wordPool = [...source.words];
      } else if (source.type === 'textbook' || source.type === 'random100') {
        const tb = YBM_CURRICULUM_DATA.textbooks.find(t => t.id === source.tbId) || YBM_CURRICULUM_DATA.textbooks[0];
        const unit = tb.units.find(u => u.unitNumber === source.unitNum) || tb.units[0];
        wordPool = unit ? [...unit.words] : [...this.activeWordList];
      } else if (source.type === 'customWordbook') {
        if (source.wbId === 'all_wbs') {
          wordPool = storage.getWordbooks().flatMap(wb => wb.words || []);
        } else {
          const wb = storage.getWordbookById(source.wbId);
          wordPool = wb ? [...wb.words] : [];
        }
      } else if (source.type === 'wrongs') {
        wordPool = storage.getWrongAnswers();
      } else {
        wordPool = [...this.activeWordList];
      }

      if (wordPool.length === 0) { this.showToast('학습할 단어가 없습니다.'); return; }
      const engine = new QuizEngine(wordPool);
      let items = [];
      if (mode === 'flashcard') items = engine.generateFlashcardDeck();
      else if (mode === 'multipleChoice') items = engine.generateMultipleChoiceQuiz(10);
      else if (mode === 'spelling') items = engine.generateSpellingQuiz(10);
      else if (mode === 'cloze') items = engine.generateSentenceClozeQuiz(10);

      this.activeStudyMode = mode;
      this.activeStudySession = { items, currentIndex: 0, correctCount: 0, wrongCount: 0, isFlipped: false, isAnswered: false };
      this.switchTab('study');
    }

    exitStudySession() {
      this.activeStudySession = null;
      this.activeStudyMode = null;
      this.render();
    }

    renderFlashcardSessionView(container) {
      const s = this.activeStudySession;
      const cur = s.items[s.currentIndex];
      const synonymsList = cur.synonyms && cur.synonyms.length > 0 ? cur.synonyms : ['비슷한 단어 분석 가능'];
      const koreanTipText = cur.koreanTip || `${cur.word}의 교과서 핵심 빈출 쓰임새입니다.`;

      container.innerHTML = `
        <div class="max-w-2xl mx-auto space-y-5 animate-pop">
          <div class="flex justify-between items-center bg-white dark:bg-slate-800 px-5 py-3 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <button id="btn-exit-study" class="text-xs font-bold text-slate-500 hover:text-rose-500 flex items-center gap-1 transition">
              <span>✕ 학습 나가기</span>
            </button>
            <div class="flex items-center gap-3">
              <div class="w-32 bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                <div class="bg-blue-600 h-full transition-all duration-300" style="width: ${((s.currentIndex + 1) / s.items.length) * 100}%"></div>
              </div>
              <span class="text-xs font-black text-blue-600 dark:text-blue-400 font-mono">${s.currentIndex + 1} / ${s.items.length}</span>
            </div>
          </div>

          <div class="perspective-1000 min-h-[420px] w-full cursor-pointer select-none" id="fc-box">
            <div class="card-flip-inner relative w-full h-full min-h-[420px] transform-style-3d ${s.isFlipped ? 'card-flipped' : ''}" id="fc-inner">
              
              <!-- 카드 앞면 -->
              <div class="absolute inset-0 backface-hidden bg-white dark:bg-slate-800 rounded-3xl p-8 border-2 border-slate-100 dark:border-slate-700 shadow-xl flex flex-col justify-between items-center text-center">
                <div class="w-full flex justify-between items-center">
                  ${this.getPosBadgeHTML(cur.pos)}
                  <span class="text-[11px] font-bold text-slate-400">클릭하거나 스페이스바로 뒤집기 🔄</span>
                </div>
                <div class="my-auto space-y-3">
                  <h2 class="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">${cur.word}</h2>
                  <p class="text-base font-mono text-blue-600 dark:text-blue-400 font-bold">${cur.phonetic || ''}</p>
                  <button id="btn-fc-audio" class="p-3 bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 rounded-2xl text-sm font-bold shadow-xs hover:scale-105 transition flex items-center gap-1.5 mx-auto">
                    <span>🔊 원어민 발음 듣기</span>
                  </button>
                </div>
                <div class="text-xs text-slate-400 flex items-center gap-1">
                  <span>💡 뜻을 떠올려본 뒤 카드를 터치하세요</span>
                </div>
              </div>

              <!-- 카드 뒷면 -->
              <div class="absolute inset-0 backface-hidden rotate-y-180 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border-2 border-indigo-500/40 shadow-2xl flex flex-col justify-between overflow-y-auto">
                <div class="flex justify-between items-center pb-2 border-b border-slate-800">
                  <div class="flex items-center gap-2">
                    <span class="text-sm font-black text-indigo-300">${cur.word}</span>
                    <span class="text-xs font-mono text-slate-400">${cur.phonetic || ''}</span>
                  </div>
                  <button class="btn-naver-dict px-2.5 py-1 rounded-lg text-[11px] font-bold" onclick="event.stopPropagation(); window.open('https://en.dict.naver.com/#/search?query=' + encodeURIComponent('${cur.word}'), '_blank')">
                    N 네이버사전
                  </button>
                </div>

                <div class="my-auto space-y-4 py-2 text-left">
                  <div>
                    <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">한국어 뜻</span>
                    <h3 class="text-2xl sm:text-3xl font-black text-emerald-400 mt-0.5">${cur.meaning}</h3>
                  </div>

                  <div class="bg-slate-800/80 rounded-2xl p-3.5 border border-slate-700 text-xs">
                    <span class="font-bold text-amber-300 block mb-1 flex items-center gap-1">
                      <span>💡 한국어 뉘앙스 & 어원 해설</span>
                    </span>
                    <p class="text-slate-200 leading-relaxed">${koreanTipText}</p>
                  </div>

                  <div>
                    <span class="text-[11px] font-bold text-slate-400 block mb-1.5">🔗 비슷한 단어 (유의어 / Synonyms)</span>
                    <div class="flex flex-wrap gap-1.5">
                      ${synonymsList.map(syn => `
                        <button class="btn-syn-chip px-2.5 py-1 rounded-xl bg-indigo-950/80 border border-indigo-500/40 text-indigo-200 hover:bg-indigo-600 hover:text-white text-xs font-bold transition flex items-center gap-1" data-word="${syn}">
                          <span>${syn}</span>
                          <span class="text-[10px] opacity-60">🔊</span>
                        </button>
                      `).join('')}
                    </div>
                  </div>

                  ${cur.example ? `
                    <div class="bg-slate-800/50 rounded-2xl p-3 text-xs border border-slate-700/60">
                      <p class="font-medium text-slate-200">${cur.example}</p>
                      ${cur.exampleKo ? `<p class="text-slate-400 mt-1">${cur.exampleKo}</p>` : ''}
                    </div>
                  ` : ''}
                </div>

                <div class="pt-2 border-t border-slate-800 text-center">
                  <span class="text-[11px] text-slate-400">아래 버튼을 눌러 암기 상태를 기록하세요</span>
                </div>
              </div>

            </div>
          </div>

          <div class="grid grid-cols-3 gap-3">
            <button id="btn-fc-again" class="py-3.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 rounded-2xl font-extrabold text-xs sm:text-sm border border-rose-200 dark:border-rose-800 shadow-sm transition">
              ❌ 모름 (1)
            </button>
            <button id="btn-fc-hard" class="py-3.5 bg-amber-50 hover:bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300 rounded-2xl font-extrabold text-xs sm:text-sm border border-amber-200 dark:border-amber-800 shadow-sm transition">
              🤔 알쏭달쏭 (2)
            </button>
            <button id="btn-fc-easy" class="py-3.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300 rounded-2xl font-extrabold text-xs sm:text-sm border border-emerald-200 dark:border-emerald-800 shadow-sm transition">
              ✨ 암기완료 (3)
            </button>
          </div>
        </div>
      `;

      document.getElementById('btn-exit-study').onclick = () => this.exitStudySession();

      const audioBtn = document.getElementById('btn-fc-audio');
      if (audioBtn) {
        audioBtn.onclick = (e) => {
          e.stopPropagation();
          tts.speak(cur.word);
        };
      }

      document.getElementById('fc-box').onclick = () => {
        s.isFlipped = !s.isFlipped;
        document.getElementById('fc-inner').classList.toggle('card-flipped', s.isFlipped);
      };

      container.querySelectorAll('.btn-syn-chip').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          tts.speak(btn.getAttribute('data-word'));
        };
      });

      const nextCard = (status) => {
        s.isFlipped = false;
        s.currentIndex += 1;
        if (s.currentIndex >= s.items.length) {
          alert('🎉 플래시카드 암기 학습을 완료했습니다!');
          storage.recordStudySession(s.items.length);
          this.exitStudySession();
        } else {
          this.renderFlashcardSessionView(container);
        }
      };

      document.getElementById('btn-fc-again').onclick = () => {
        storage.addWrongAnswer(cur);
        nextCard('again');
      };
      document.getElementById('btn-fc-hard').onclick = () => nextCard('hard');
      document.getElementById('btn-fc-easy').onclick = () => nextCard('easy');
    }

    renderChoiceQuizSessionView(container) {
      const s = this.activeStudySession;
      const cur = s.items[s.currentIndex];
      const isCloze = cur.type === 'cloze';
      const targetWord = cur.wordObj ? cur.wordObj.word : (cur.correctAnswer || cur.prompt);

      container.innerHTML = `
        <div class="max-w-2xl mx-auto space-y-5 animate-pop">
          <!-- 상단 진행상황 & 스코어 -->
          <div class="flex justify-between items-center bg-white dark:bg-slate-800 px-5 py-3 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <button id="btn-exit-study" class="text-xs font-bold text-slate-500 hover:text-rose-500 flex items-center gap-1 transition">
              <span>✕ 학습 나가기</span>
            </button>
            <div class="flex items-center gap-3">
              <div class="flex items-center gap-2 text-xs font-bold font-mono">
                <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">정답 ${s.correctCount}</span>
                <span class="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">오답 ${s.wrongCount}</span>
              </div>
              <div class="w-24 bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                <div class="bg-blue-600 h-full transition-all duration-300" style="width: ${((s.currentIndex + 1) / s.items.length) * 100}%"></div>
              </div>
              <span class="text-xs font-black text-blue-600 dark:text-blue-400 font-mono">${s.currentIndex + 1}/${s.items.length}</span>
            </div>
          </div>

          <!-- 문제 카드 -->
          <div id="quiz-card" class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border-2 border-slate-100 dark:border-slate-700 shadow-xl text-center space-y-3 transition-all duration-300">
            <div class="flex justify-between items-center">
              <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${isCloze ? 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300' : 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300'}">
                ${isCloze ? '📝 예문 빈칸 채우기' : '🎯 4지선다 퀴즈'}
              </span>
              ${cur.pos ? this.getPosBadgeHTML(cur.pos) : ''}
            </div>

            <div class="py-2">
              <h2 id="quiz-prompt-text" class="${isCloze ? 'text-xl sm:text-2xl font-bold leading-relaxed' : 'text-3xl sm:text-5xl font-black tracking-tight'} text-slate-900 dark:text-white">
                ${cur.prompt || cur.promptSentence}
              </h2>
              ${cur.phonetic ? `<p class="text-sm font-mono text-blue-500 font-bold mt-1">${cur.phonetic}</p>` : ''}
              ${cur.sentenceKo ? `<p class="text-xs text-slate-400 mt-2">${cur.sentenceKo}</p>` : ''}
            </div>

            ${!isCloze ? `
              <button id="btn-prompt-tts" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-blue-50 hover:text-blue-600 text-xs font-bold transition">
                <span>🔊 발음 듣기</span>
              </button>
            ` : ''}
          </div>

          <!-- 보기 그리드 -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" id="opt-grid">
            ${cur.options.map((opt, i) => `
              <button class="btn-opt p-4 sm:p-5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-400 dark:hover:border-blue-500 text-slate-800 dark:text-white font-bold text-sm text-left transition-all duration-200 flex items-center justify-between group shadow-sm hover:shadow" data-correct="${opt.isCorrect}" data-text="${opt.text}">
                <div class="flex items-center gap-3">
                  <span class="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-700 group-hover:bg-blue-100 dark:group-hover:bg-blue-900 group-hover:text-blue-600 text-slate-500 dark:text-slate-400 font-mono text-xs font-bold flex items-center justify-center">${i + 1}</span>
                  <span class="opt-label">${opt.text}</span>
                </div>
                <span class="opt-badge hidden text-xs font-extrabold"></span>
              </button>
            `).join('')}
          </div>

          <!-- 정답/오답 결과 배너 -->
          <div id="fb-box" class="hidden rounded-3xl p-5 border-2 transition-all duration-300 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div class="flex items-center gap-3 text-left w-full sm:w-auto">
              <div id="fb-icon" class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"></div>
              <div>
                <div id="fb-title" class="font-black text-base"></div>
                <div id="fb-desc" class="text-xs mt-0.5"></div>
              </div>
            </div>
            <button id="btn-next-q" class="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-xs shadow-lg transition flex items-center justify-center gap-1.5 flex-shrink-0">
              <span>다음 문제</span>
              <span>➔</span>
            </button>
          </div>
        </div>
      `;

      document.getElementById('btn-exit-study').onclick = () => this.exitStudySession();

      const promptTtsBtn = document.getElementById('btn-prompt-tts');
      if (promptTtsBtn) {
        promptTtsBtn.onclick = () => tts.speak(targetWord);
      }

      container.querySelectorAll('.btn-opt').forEach(btn => {
        btn.onclick = () => {
          if (s.isAnswered) return;
          s.isAnswered = true;

          const isCor = btn.getAttribute('data-correct') === 'true';
          const fbBox = document.getElementById('fb-box');
          const fbIcon = document.getElementById('fb-icon');
          const fbTitle = document.getElementById('fb-title');
          const fbDesc = document.getElementById('fb-desc');
          const quizCard = document.getElementById('quiz-card');

          container.querySelectorAll('.btn-opt').forEach(b => {
            b.classList.add('cursor-default');
            b.classList.remove('hover:border-blue-400', 'dark:hover:border-blue-500');
            if (b.getAttribute('data-correct') === 'true') {
              b.classList.add('border-emerald-500', 'bg-emerald-50/60', 'dark:bg-emerald-950/30', 'text-emerald-700', 'dark:text-emerald-300');
              const badge = b.querySelector('.opt-badge');
              if (badge) {
                badge.classList.remove('hidden');
                badge.classList.add('text-emerald-600', 'dark:text-emerald-400');
                badge.innerText = '✓ 정답';
              }
            }
          });

          if (isCor) {
            sounds.playCorrect();
            triggerConfetti(btn);

            btn.classList.add('border-emerald-500', 'bg-emerald-100', 'dark:bg-emerald-900/50', 'text-emerald-800', 'dark:text-emerald-200', 'ring-2', 'ring-emerald-500', 'animate-pop', 'shadow-md');
            quizCard.classList.add('border-emerald-400', 'dark:border-emerald-500', 'bg-emerald-50/30', 'dark:bg-emerald-950/20');

            fbBox.className = 'rounded-3xl p-5 border-2 border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 animate-pop flex flex-col sm:flex-row justify-between items-center gap-4';
            fbIcon.className = 'w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-2xl flex-shrink-0 shadow-md';
            fbIcon.innerText = '🎉';
            fbTitle.className = 'font-black text-base text-emerald-700 dark:text-emerald-300';
            fbTitle.innerText = '정답입니다! 완벽하게 맞추셨습니다.';
            fbDesc.className = 'text-xs text-emerald-600 dark:text-emerald-400';
            fbDesc.innerText = `단어: "${targetWord}" ${cur.wordObj?.meaning ? '➔ ' + cur.wordObj.meaning : ''}`;

            s.correctCount += 1;
            tts.speak(targetWord);
          } else {
            sounds.playWrong();

            btn.classList.add('border-rose-500', 'bg-rose-100', 'dark:bg-rose-900/50', 'text-rose-800', 'dark:text-rose-200', 'ring-2', 'ring-rose-500', 'animate-shake', 'shadow-md');
            const badge = btn.querySelector('.opt-badge');
            if (badge) {
              badge.classList.remove('hidden');
              badge.classList.add('text-rose-600', 'dark:text-rose-400');
              badge.innerText = '✕ 내 선택';
            }

            quizCard.classList.add('border-rose-400', 'dark:border-rose-500', 'bg-rose-50/30', 'dark:bg-rose-950/20', 'animate-shake');

            fbBox.className = 'rounded-3xl p-5 border-2 border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100 animate-pop flex flex-col sm:flex-row justify-between items-center gap-4';
            fbIcon.className = 'w-12 h-12 rounded-2xl bg-rose-500 text-white flex items-center justify-center text-2xl flex-shrink-0 shadow-md';
            fbIcon.innerText = '❌';
            fbTitle.className = 'font-black text-base text-rose-700 dark:text-rose-300';
            fbTitle.innerText = '아쉽습니다! 오답노트에 자동 저장되었습니다.';
            fbDesc.className = 'text-xs text-rose-600 dark:text-rose-400 font-semibold';
            fbDesc.innerText = `정답: "${cur.correctAnswer}" (${targetWord})`;

            if (cur.wordObj) storage.addWrongAnswer(cur.wordObj);
            s.wrongCount += 1;
            tts.speak(targetWord);
          }

          fbBox.classList.remove('hidden');
        };
      });

      document.getElementById('btn-next-q').onclick = () => {
        s.isAnswered = false;
        s.currentIndex += 1;
        if (s.currentIndex >= s.items.length) {
          storage.recordStudySession(s.items.length);
          alert(`🎉 퀴즈 완료!\n\n총 문제: ${s.items.length}개\n정답: ${s.correctCount}개\n오답: ${s.wrongCount}개`);
          this.exitStudySession();
        } else {
          this.renderChoiceQuizSessionView(container);
        }
      };
    }

    renderSpellingSessionView(container) {
      const s = this.activeStudySession;
      const cur = s.items[s.currentIndex];

      container.innerHTML = `
        <div class="max-w-2xl mx-auto space-y-5 animate-pop">
          <!-- 상단 진행상황 -->
          <div class="flex justify-between items-center bg-white dark:bg-slate-800 px-5 py-3 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <button id="btn-exit-study" class="text-xs font-bold text-slate-500 hover:text-rose-500 flex items-center gap-1 transition">
              <span>✕ 학습 나가기</span>
            </button>
            <div class="flex items-center gap-3">
              <div class="flex items-center gap-2 text-xs font-bold font-mono">
                <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">정답 ${s.correctCount}</span>
                <span class="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">오답 ${s.wrongCount}</span>
              </div>
              <div class="w-24 bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                <div class="bg-purple-600 h-full transition-all duration-300" style="width: ${((s.currentIndex + 1) / s.items.length) * 100}%"></div>
              </div>
              <span class="text-xs font-black text-purple-600 dark:text-purple-400 font-mono">${s.currentIndex + 1}/${s.items.length}</span>
            </div>
          </div>

          <!-- 스펠링 문제 카드 -->
          <div id="spell-card" class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border-2 border-slate-100 dark:border-slate-700 shadow-xl text-center space-y-4 transition-all duration-300">
            <div class="flex justify-between items-center">
              <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300">
                ✍️ 스펠링 쓰기
              </span>
              ${cur.pos ? this.getPosBadgeHTML(cur.pos) : ''}
            </div>

            <div>
              <span class="text-xs font-bold text-slate-400 block mb-1">제시된 뜻에 맞는 단어를 입력하세요</span>
              <h2 class="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">${cur.promptMeaning}</h2>
            </div>

            <div class="p-3 bg-purple-50/50 dark:bg-purple-950/30 rounded-2xl border border-purple-100 dark:border-purple-800/50">
              <span class="text-[11px] font-bold text-purple-500 block mb-0.5">글자 힌트 (${cur.targetWord.length}글자)</span>
              <p class="text-lg font-mono font-extrabold text-purple-700 dark:text-purple-300 tracking-widest">${cur.hintMask}</p>
            </div>

            <button id="btn-spell-tts" class="inline-flex items-center gap-1.5 px-3.5 py-2 text-purple-600 dark:text-purple-300 bg-purple-50 dark:bg-purple-900/40 rounded-xl text-xs font-bold hover:scale-105 transition">
              <span>🔊 발음 힌트 듣기</span>
            </button>

            <form id="form-spell" class="pt-2 space-y-3">
              <input id="in-spell" type="text" autocomplete="off" autofocus placeholder="여기에 스펠링을 입력하세요..." class="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 rounded-2xl p-3.5 text-center text-xl font-mono font-bold outline-none transition">
              <button id="btn-spell-submit" type="submit" class="w-full py-3.5 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-bold text-sm shadow-md transition">
                정답 확인
              </button>
            </form>
          </div>

          <!-- 스펠링 결과 배너 -->
          <div id="spell-fb-box" class="hidden rounded-3xl p-5 border-2 transition-all duration-300 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div class="flex items-center gap-3 text-left w-full sm:w-auto">
              <div id="spell-fb-icon" class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-md"></div>
              <div>
                <div id="spell-fb-title" class="font-black text-base"></div>
                <div id="spell-fb-desc" class="text-xs mt-0.5"></div>
              </div>
            </div>
            <button id="btn-next-spell" class="w-full sm:w-auto px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-bold text-xs shadow-lg transition flex items-center justify-center gap-1.5 flex-shrink-0">
              <span>다음 단어</span>
              <span>➔</span>
            </button>
          </div>
        </div>
      `;

      document.getElementById('btn-exit-study').onclick = () => this.exitStudySession();
      document.getElementById('btn-spell-tts').onclick = () => tts.speak(cur.targetWord);

      const inSpell = document.getElementById('in-spell');
      inSpell.focus();

      document.getElementById('form-spell').onsubmit = (e) => {
        e.preventDefault();
        if (s.isAnswered) return;
        s.isAnswered = true;

        const val = inSpell.value.trim().toLowerCase();
        const isCor = val === cur.targetWord;
        const fbBox = document.getElementById('spell-fb-box');
        const fbIcon = document.getElementById('spell-fb-icon');
        const fbTitle = document.getElementById('spell-fb-title');
        const fbDesc = document.getElementById('spell-fb-desc');
        const spellCard = document.getElementById('spell-card');
        const submitBtn = document.getElementById('btn-spell-submit');

        inSpell.disabled = true;
        if (submitBtn) submitBtn.classList.add('hidden');

        if (isCor) {
          sounds.playCorrect();
          triggerConfetti(inSpell);

          inSpell.classList.add('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-950/40', 'text-emerald-700', 'dark:text-emerald-300', 'ring-2', 'ring-emerald-500', 'animate-pop');
          spellCard.classList.add('border-emerald-400', 'dark:border-emerald-500', 'bg-emerald-50/20');

          fbBox.className = 'rounded-3xl p-5 border-2 border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 animate-pop flex flex-col sm:flex-row justify-between items-center gap-4';
          fbIcon.className = 'w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-2xl flex-shrink-0 shadow-md';
          fbIcon.innerText = '🎉';
          fbTitle.className = 'font-black text-base text-emerald-700 dark:text-emerald-300';
          fbTitle.innerText = '완벽합니다! 철자를 정확하게 작성하셨습니다.';
          fbDesc.className = 'text-xs text-emerald-600 dark:text-emerald-400';
          fbDesc.innerText = `정답: "${cur.targetWord}" (${cur.promptMeaning})`;

          s.correctCount += 1;
          tts.speak(cur.targetWord);
        } else {
          sounds.playWrong();

          inSpell.classList.add('border-rose-500', 'bg-rose-50', 'dark:bg-rose-950/40', 'text-rose-700', 'dark:text-rose-300', 'ring-2', 'ring-rose-500', 'animate-shake');
          spellCard.classList.add('border-rose-400', 'dark:border-rose-500', 'bg-rose-50/20', 'animate-shake');

          fbBox.className = 'rounded-3xl p-5 border-2 border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100 animate-pop flex flex-col sm:flex-row justify-between items-center gap-4';
          fbIcon.className = 'w-12 h-12 rounded-2xl bg-rose-500 text-white flex items-center justify-center text-2xl flex-shrink-0 shadow-md';
          fbIcon.innerText = '❌';
          fbTitle.className = 'font-black text-base text-rose-700 dark:text-rose-300';
          fbTitle.innerText = '아쉽습니다! 오답노트에 자동 등록되었습니다.';
          fbDesc.className = 'text-xs text-rose-600 dark:text-rose-400 font-semibold';
          fbDesc.innerText = `올바른 스펠링: "${cur.targetWord}" (입력: ${val || '미입력'})`;

          if (cur.wordObj) storage.addWrongAnswer(cur.wordObj);
          s.wrongCount += 1;
          tts.speak(cur.targetWord);
        }

        fbBox.classList.remove('hidden');
      };

      document.getElementById('btn-next-spell').onclick = () => {
        s.isAnswered = false;
        s.currentIndex += 1;
        if (s.currentIndex >= s.items.length) {
          storage.recordStudySession(s.items.length);
          alert(`🎉 스펠링 퀴즈 완료!\n\n총 문제: ${s.items.length}개\n정답: ${s.correctCount}개\n오답: ${s.wrongCount}개`);
          this.exitStudySession();
        } else {
          this.renderSpellingSessionView(container);
        }
      };
    }

    // 5. 오답노트 탭
    renderWrongAnswersTab(container) {
      const wrongs = storage.getWrongAnswers();
      container.innerHTML = `
        <div class="space-y-6">
          <div class="flex justify-between items-center bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <div>
              <h1 class="text-2xl font-extrabold text-slate-800 dark:text-white">오답노트</h1>
              <p class="text-sm text-slate-500 mt-1">틀렸던 단어를 다시 집중 복습하세요.</p>
            </div>
            ${wrongs.length > 0 ? `
              <button id="btn-clear-wrongs" class="text-xs font-bold text-rose-500 border border-rose-200 px-3 py-1.5 rounded-xl">전체 비우기</button>
            ` : ''}
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${wrongs.length > 0 ? wrongs.map(w => `
              <div class="bg-white dark:bg-slate-800 rounded-3xl p-5 border-l-4 border-l-rose-500 border border-slate-100 dark:border-slate-700 custom-shadow flex flex-col justify-between">
                <div>
                  <div class="flex justify-between items-start mb-2">
                    <h3 class="text-xl font-extrabold text-slate-800 dark:text-white">${w.word}</h3>
                    <span class="text-xs font-bold text-rose-500">${w.wrongCount || 1}회 틀림</span>
                  </div>
                  <div class="text-base font-bold text-slate-700 dark:text-slate-200 mb-2">${w.meaning}</div>
                </div>
                <div class="pt-3 border-t border-slate-100 dark:border-slate-700 flex justify-between text-xs">
                  <button class="btn-card-tts text-slate-400" data-word="${w.word}">🔊 발음</button>
                  <button class="btn-del-wrong text-rose-500 font-bold" data-word-id="${w.id}">암기 완료 (삭제)</button>
                </div>
              </div>
            `).join('') : `
              <div class="col-span-full py-12 text-center text-slate-400 bg-white dark:bg-slate-800 rounded-3xl border">
                🎉 틀린 단어가 없습니다!
              </div>
            `}
          </div>
        </div>
      `;

      if (document.getElementById('btn-clear-wrongs')) {
        document.getElementById('btn-clear-wrongs').onclick = () => {
          if (confirm('오답노트를 초기화할까요?')) { storage.clearWrongAnswers(); this.render(); }
        };
      }
      container.querySelectorAll('.btn-card-tts').forEach(btn => {
        btn.onclick = () => tts.speak(btn.getAttribute('data-word'));
      });
      container.querySelectorAll('.btn-del-wrong').forEach(btn => {
        btn.onclick = () => {
          storage.removeWrongAnswer(btn.getAttribute('data-word-id'));
          this.showToast('오답노트에서 제거되었습니다.');
          this.render();
        };
      });
    }

    // 6. 설정 탭
    renderSettingsTab(container) {
      const s = storage.getSettings();
      const streak = storage.getStreakData();
      container.innerHTML = `
        <div class="max-w-2xl mx-auto space-y-6">
          <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h1 class="text-2xl font-extrabold text-slate-800 dark:text-white">설정 & 통계</h1>
            <p class="text-sm text-slate-500 mt-1">연속 학습일: 🔥 <strong>${streak.currentStreak || 1}일</strong></p>
          </div>
          <div class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
            <h3 class="text-base font-bold text-slate-800 dark:text-white">발음 음성 속도</h3>
            <input id="set-tts-speed" type="range" min="0.6" max="1.3" step="0.1" value="${s.ttsSpeed || 0.9}" class="w-full">
            <button id="btn-test-sound" class="py-2 px-4 bg-slate-100 dark:bg-slate-700 rounded-xl text-xs font-bold">🔊 발음 테스트</button>
          </div>
        </div>
      `;
      document.getElementById('set-tts-speed').oninput = (e) => {
        const val = parseFloat(e.target.value);
        s.ttsSpeed = val;
        storage.saveSettings(s);
        tts.setRate(val);
      };
      document.getElementById('btn-test-sound').onclick = () => tts.speak('VocaQuest English vocabulary test.');
    }
  }

  // 인스턴스 초기화
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', () => {
      window.app = new App();
    });
  } else {
    window.app = new App();
  }
})();
