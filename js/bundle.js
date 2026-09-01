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
  "adaptor": { meaning: "어댑터, 변환 플러그", pos: "n.", phonetic: "/əˈdæptər/", example: "Do you have a universal travel adaptor for this socket?" },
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
  "admission ticket": { meaning: "입장권", pos: "n.", phonetic: "/ədˈmɪʃn ˈtɪkɪt/", example: "Show your admission ticket at the gate." },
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
  "afternoon tea": { meaning: "애프터눈 티", pos: "n.", phonetic: "/ˌæftərˈnuːn ˈtiː/", example: "We enjoyed afternoon tea with fresh scones in London." },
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
  "air conditioner": { meaning: "에어컨", pos: "n.", phonetic: "/ˈer kənˈdɪʃənər/", example: "Turn down the air conditioner if it is too cold." },
  "air freshener": { meaning: "공기청정제, 방향제", pos: "n.", phonetic: "/ˈer ˈfreʃnər/", example: "Spray air freshener in the hotel room." },
  "air mattress": { meaning: "에어 매트리스", pos: "n.", phonetic: "/ˈer ˈmætrəs/", example: "Inflate the air mattress for our camping trip." },
  "air ticket": { meaning: "비행기표, 항공권", pos: "n.", phonetic: "/ˈer ˈtɪkɪt/", example: "Book a round-trip air ticket to London." },
  "aircraft": { meaning: "항공기, 비행기", pos: "n.", phonetic: "/ˈerkræft/", example: "Commercial aircraft fly across continents." },
  "airfare": { meaning: "항공료, 비행기 요금", pos: "n.", phonetic: "/ˈerfer/", example: "Look for discounts on round-trip airfare." },
  "airline": { meaning: "항공사", pos: "n.", phonetic: "/ˈerlaɪn/", example: "Book tickets with the national airline." },
  "airplane": { meaning: "비행기", pos: "n.", phonetic: "/ˈerpleɪn/", example: "The airplane took off smoothly on time." },
  "airport": { meaning: "공항", pos: "n.", phonetic: "/ˈerpɔːrt/", example: "Arrive at the airport two hours early." },
  "airport basket": { meaning: "airport basket (일상·여행 표현)", pos: "n.", phonetic: "/airport basket/", example: "Enjoy the wonderful airport basket during your trip." },
  "airport booth": { meaning: "airport booth (일상·여행 표현)", pos: "n.", phonetic: "/airport booth/", example: "Enjoy the wonderful airport booth during your trip." },
  "airport breeze": { meaning: "airport breeze (일상·여행 표현)", pos: "n.", phonetic: "/airport breeze/", example: "Enjoy the wonderful airport breeze during your trip." },
  "airport buffet": { meaning: "airport buffet (일상·여행 표현)", pos: "n.", phonetic: "/airport buffet/", example: "Enjoy the wonderful airport buffet during your trip." },
  "airport cafe": { meaning: "airport cafe (일상·여행 표현)", pos: "n.", phonetic: "/airport cafe/", example: "Enjoy the wonderful airport cafe during your trip." },
  "airport card": { meaning: "airport card (일상·여행 표현)", pos: "n.", phonetic: "/airport card/", example: "Enjoy the wonderful airport card during your trip." },
  "airport corner": { meaning: "airport corner (일상·여행 표현)", pos: "n.", phonetic: "/airport corner/", example: "Enjoy the wonderful airport corner during your trip." },
  "airport counter": { meaning: "airport counter (일상·여행 표현)", pos: "n.", phonetic: "/airport counter/", example: "Enjoy the wonderful airport counter during your trip." },
  "airport deck": { meaning: "airport deck (일상·여행 표현)", pos: "n.", phonetic: "/airport deck/", example: "Enjoy the wonderful airport deck during your trip." },
  "airport express": { meaning: "airport express (일상·여행 표현)", pos: "n.", phonetic: "/airport express/", example: "Enjoy the wonderful airport express during your trip." },
  "airport fare": { meaning: "airport fare (일상·여행 표현)", pos: "n.", phonetic: "/airport fare/", example: "Enjoy the wonderful airport fare during your trip." },
  "airport gate area": { meaning: "탑승구 대기 공간", pos: "n.", phonetic: "/ˈerpɔːrt ɡeɪt ˈeriə/", example: "Wait comfortably in the airport gate area." },
  "airport guide": { meaning: "airport guide (일상·여행 표현)", pos: "n.", phonetic: "/airport guide/", example: "Enjoy the wonderful airport guide during your trip." },
  "airport kiosk": { meaning: "airport kiosk (일상·여행 표현)", pos: "n.", phonetic: "/airport kiosk/", example: "Enjoy the wonderful airport kiosk during your trip." },
  "airport line": { meaning: "airport line (일상·여행 표현)", pos: "n.", phonetic: "/airport line/", example: "Enjoy the wonderful airport line during your trip." },
  "airport lounge": { meaning: "airport lounge (일상·여행 표현)", pos: "n.", phonetic: "/airport lounge/", example: "Enjoy the wonderful airport lounge during your trip." },
  "airport market": { meaning: "airport market (일상·여행 표현)", pos: "n.", phonetic: "/airport market/", example: "Enjoy the wonderful airport market during your trip." },
  "airport pass": { meaning: "airport pass (일상·여행 표현)", pos: "n.", phonetic: "/airport pass/", example: "Enjoy the wonderful airport pass during your trip." },
  "airport platter": { meaning: "airport platter (일상·여행 표현)", pos: "n.", phonetic: "/airport platter/", example: "Enjoy the wonderful airport platter during your trip." },
  "airport room": { meaning: "airport room (일상·여행 표현)", pos: "n.", phonetic: "/airport room/", example: "Enjoy the wonderful airport room during your trip." },
  "airport shuttle": { meaning: "공항 셔틀버스", pos: "n.", phonetic: "/airport shuttle/", example: "Enjoy the wonderful airport shuttle during your trip." },
  "airport special": { meaning: "airport special (일상·여행 표현)", pos: "n.", phonetic: "/airport special/", example: "Enjoy the wonderful airport special during your trip." },
  "airport spot": { meaning: "airport spot (일상·여행 표현)", pos: "n.", phonetic: "/airport spot/", example: "Enjoy the wonderful airport spot during your trip." },
  "airport station": { meaning: "airport station (일상·여행 표현)", pos: "n.", phonetic: "/airport station/", example: "Enjoy the wonderful airport station during your trip." },
  "airport suite": { meaning: "airport suite (일상·여행 표현)", pos: "n.", phonetic: "/airport suite/", example: "Enjoy the wonderful airport suite during your trip." },
  "airport table": { meaning: "airport table (일상·여행 표현)", pos: "n.", phonetic: "/airport table/", example: "Enjoy the wonderful airport table during your trip." },
  "airport ticket": { meaning: "airport ticket (일상·여행 표현)", pos: "n.", phonetic: "/airport ticket/", example: "Enjoy the wonderful airport ticket during your trip." },
  "airport tour": { meaning: "airport tour (일상·여행 표현)", pos: "n.", phonetic: "/airport tour/", example: "Enjoy the wonderful airport tour during your trip." },
  "airport trail": { meaning: "airport trail (일상·여행 표현)", pos: "n.", phonetic: "/airport trail/", example: "Enjoy the wonderful airport trail during your trip." },
  "airport view": { meaning: "airport view (일상·여행 표현)", pos: "n.", phonetic: "/airport view/", example: "Enjoy the wonderful airport view during your trip." },
  "airport walk": { meaning: "airport walk (일상·여행 표현)", pos: "n.", phonetic: "/airport walk/", example: "Enjoy the wonderful airport walk during your trip." },
  "aisle seat": { meaning: "통로 쪽 좌석", pos: "n.", phonetic: "/ˈaɪl ˈsiːt/", example: "I prefer an aisle seat so I can stand up easily." },
  "alacrity": { meaning: "민첩함, 활발함", pos: "n.", phonetic: "/əˈlækrəti/", example: "Answer quiz questions with alacrity." },
  "alarm": { meaning: "경보, 자명종; 불안하게 하다", pos: "n./v.", phonetic: "/əˈlɑːrm/", example: "The morning alarm rings at 6:30." },
  "alarm clock": { meaning: "자명종, 알람 시계", pos: "n.", phonetic: "/əˈlɑːrm klɑːk/", example: "Set the alarm clock for six o'clock." },
  "alarm clock buzzer": { meaning: "알람 시계 버저", pos: "n.", phonetic: "/əˈlɑːrm klɑːk ˈbʌzər/", example: "Wake up to the loud alarm clock buzzer." },
  "album": { meaning: "앨범, 사진첩, 음반", pos: "n.", phonetic: "/ˈælbəm/", example: "Look through old family photo albums." },
  "alert": { meaning: "경고; 기민한; 경고하다", pos: "n./a./v.", phonetic: "/əˈlɜːrt/", example: "Stay alert during the exam." },
  "algebra": { meaning: "대수학", pos: "n.", phonetic: "/ˈældʒɪbrə/", example: "Learn quadratic equations in algebra." },
  "alien": { meaning: "외계의, 이질적인; 외계인", pos: "a./n.", phonetic: "/ˈeɪliən/", example: "Explore foreign alien planets in sci-fi." },
  "alike": { meaning: "비슷한; 똑같이", pos: "a./ad.", phonetic: "/əˈlaɪk/", example: "Teachers and students alike celebrated." },
  "aliment": { meaning: "영양물, 음식", pos: "n.", phonetic: "/ˈæləmənt/", example: "Healthy aliment for mind and body." },
  "alive": { meaning: "살아있는, 생생한", pos: "a.", phonetic: "/əˈlaɪv/", example: "Keep your curiosity alive." },
  "allergist": { meaning: "알레르기 전문의", pos: "n.", phonetic: "/ˈælərdʒɪst/", example: "Consult an allergist about food reactions." },
  "allergy": { meaning: "알레르기", pos: "n.", phonetic: "/ˈælərdʒi/", example: "I have a severe peanut allergy." },
  "alleviate": { meaning: "완화하다, 경감하다", pos: "v.", phonetic: "/əˈliːvieɪt/", example: "Warm tea alleviates sore throats." },
  "alliance": { meaning: "동맹, 연합", pos: "n.", phonetic: "/əˈlaɪəns/", example: "An educational global alliance." },
  "all-inclusive": { meaning: "모든 것이 포함된", pos: "a.", phonetic: "/ˌɔːl ɪnˈkluːsɪv/", example: "We booked an all-inclusive beach resort package." },
  "allocate": { meaning: "할당하다, 배분하다", pos: "v.", phonetic: "/ˈæləkeɪt/", example: "Allocate an hour each day for reading." },
  "allocation": { meaning: "할당, 배분", pos: "n.", phonetic: "/ˌæləˈkeɪʃn/", example: "Fair resource allocation in schools." },
  "allot": { meaning: "할당하다, 배당하다", pos: "v.", phonetic: "/əˈlɑːt/", example: "Allot twenty minutes per quiz section." },
  "allow": { meaning: "허락하다, 인정하다", pos: "v.", phonetic: "/əˈlaʊ/", example: "Teachers allow students to ask questions." },
  "allowance": { meaning: "용돈, 허용량", pos: "n.", phonetic: "/əˈlaʊəns/", example: "Manage monthly pocket money allowance." },
  "alloy": { meaning: "합금; 합금하다", pos: "n./v.", phonetic: "/ˈælɔɪ/", example: "Bronze is a sturdy copper alloy." },
  "allure": { meaning: "매혹하다, 유혹하다; 매력", pos: "v./n.", phonetic: "/əˈlʊr/", example: "The timeless allure of classical music." },
  "alluvial": { meaning: "충적의, 충적토의", pos: "a.", phonetic: "/əˈluːviəl/", example: "Fertile alluvial river plains." },
  "ally": { meaning: "동맹국, 협력자; 동맹을 맺다", pos: "n./v.", phonetic: "/ˈælaɪ/", example: "Books are your faithful lifelong allies." },
  "almond croissant": { meaning: "아몬드 크루아상", pos: "n.", phonetic: "/ˈɑːmənd krwɑːˈsɑːŋ/", example: "Bite into a sweet flaky almond croissant." },
  "almond milk": { meaning: "아몬드 밀크", pos: "n.", phonetic: "/ˈɑːmənd mɪlk/", example: "Could I get an iced latte made with almond milk?" },
  "almost": { meaning: "거의, 하마터면", pos: "ad.", phonetic: "/ˈɔːlmoʊst/", example: "Homework is almost finished." },
  "aloe vera lotion": { meaning: "알로에 베라 로션", pos: "n.", phonetic: "/ˌæloʊ ˈvɪrə ˈloʊʃn/", example: "Apply soothing aloe vera lotion after sunbathing." },
  "alone": { meaning: "혼자의, 홀로", pos: "a./ad.", phonetic: "/əˈloʊn/", example: "He likes walking alone in the park." },
  "alphabet": { meaning: "알파벳, 자모", pos: "n.", phonetic: "/ˈælfəbet/", example: "The English alphabet has 26 letters." },
  "alphabetical": { meaning: "알파벳순의", pos: "a.", phonetic: "/ˌælfəˈbetɪkl/", example: "Arrange the guest list in alphabetical order." },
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
  "amenities": { meaning: "편의시설, 어메니티", pos: "n.", phonetic: "/əˈmenətiːz/", example: "The hotel offers complimentary bathroom amenities." },
  "amenity": { meaning: "생활 편의 시설", pos: "n.", phonetic: "/əˈmenəti/", example: "Modern campus student amenities." },
  "americano": { meaning: "아메리카노 커피", pos: "n.", phonetic: "/əˌmerɪˈkɑːnoʊ/", example: "I start every morning with an iced americano." },
  "amiable": { meaning: "친절한, 상냥한", pos: "a.", phonetic: "/ˈeɪmiəbl/", example: "An amiable and welcoming smile." },
  "amity": { meaning: "우호, 친선", pos: "n.", phonetic: "/ˈæməti/", example: "International amity and cultural exchange." },
  "ample": { meaning: "충분한, 풍부한", pos: "a.", phonetic: "/ˈæmpl/", example: "Allow ample time for test preparation." },
  "amplify": { meaning: "증폭시키다, 확대하다", pos: "v.", phonetic: "/ˈæmplɪfaɪ/", example: "Loudspeakers amplify the sound." },
  "amuse": { meaning: "즐겁게 하다, 웃기다", pos: "v.", phonetic: "/əˈmjuːz/", example: "The cartoon amused the children." },
  "amusement": { meaning: "오락, 놀이, 즐거움", pos: "n.", phonetic: "/əˈmjuːzmənt/", example: "Ride roller coasters at the amusement park." },
  "amusement park": { meaning: "놀이공원", pos: "n.", phonetic: "/əˈmjuːzmənt pɑːrk/", example: "The children spent all day riding rollercoasters at the amusement park." },
  "analog clock": { meaning: "아날로그 벽시계", pos: "n.", phonetic: "/ˈænəlɔːɡ klɑːk/", example: "The station wall has a large analog clock." },
  "analogy": { meaning: "유추, 유사점, 비유", pos: "n.", phonetic: "/əˈnælədʒi/", example: "Explain physics using an everyday analogy." },
  "analysis": { meaning: "분석, 분해, 검토", pos: "n.", phonetic: "/əˈnæləsɪs/", example: "A detailed analysis of test questions." },
  "analyze": { meaning: "분석하다", pos: "v.", phonetic: "/ˈænəlaɪz/", example: "Analyze the data carefully." },
  "ancestor": { meaning: "조상, 선조", pos: "n.", phonetic: "/ˈænsestər/", example: "Honor our historical ancestors." },
  "anchor": { meaning: "닻, 앵커, 고정하다", pos: "n./v.", phonetic: "/ˈæŋkər/", example: "Drop the ship anchor in harbor." },
  "anchovy": { meaning: "멸치, 안초비", pos: "n.", phonetic: "/ˈæntʃoʊvi/", example: "Add anchovies to make flavorful pasta sauce." },
  "ancient": { meaning: "고대의, 먼 옛날의", pos: "a.", phonetic: "/ˈeɪnʃənt/", example: "Explore ancient Greek civilization." },
  "anecdote": { meaning: "일화, 재미있는 이야기", pos: "n.", phonetic: "/ˈænɪkdoʊt/", example: "Share humorous historical anecdotes." },
  "angle": { meaning: "각도, 관점; 각을 잡다", pos: "n./v.", phonetic: "/ˈæŋɡl/", example: "Measure ninety-degree right angles." },
  "angry": { meaning: "화난, 성난", pos: "a.", phonetic: "/ˈæŋɡri/", example: "Why are you angry with me?" },
  "animal": { meaning: "동물, 짐승", pos: "n.", phonetic: "/ˈænɪml/", example: "Lions and tigers are wild animals." },
  "animate": { meaning: "생기를 불어넣다; 살아있는", pos: "v./a.", phonetic: "/ˈænɪmeɪt/", example: "Animate cartoon illustrations." },
  "animation": { meaning: "애니메이션, 만화영화, 생기", pos: "n.", phonetic: "/ˌænɪˈmeɪʃn/", example: "Watch captivating 3D animations." },
  "anise": { meaning: "아니스(향신료)", pos: "n.", phonetic: "/ˈænɪs/", example: "Star anise gives this warm pho broth a deep aroma." },
  "ankle": { meaning: "발목", pos: "n.", phonetic: "/ˈæŋkl/", example: "Do not twist your ankle while running." },
  "ankle boots": { meaning: "발목 부츠, 앵클부츠", pos: "n.", phonetic: "/ˈæŋkl buːts/", example: "Wear comfortable ankle boots for walking." },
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
  "antipasto": { meaning: "에피타이저, 전채", pos: "n.", phonetic: "/ˌæntiˈpæstoʊ/", example: "Order an Italian antipasto platter with cheese and olives." },
  "antique": { meaning: "골동품; 골동품의, 고풍의", pos: "n./a.", phonetic: "/ænˈtiːk/", example: "An antique wooden grandfather clock." },
  "antonym": { meaning: "반의어, 반대말", pos: "n.", phonetic: "/ˈæntənɪm/", example: "Hot is the antonym of cold." },
  "anxiety": { meaning: "불안, 걱정, 염려", pos: "n.", phonetic: "/æŋˈzaɪəti/", example: "Relieve test anxiety through deep breathing." },
  "anxious": { meaning: "불안한, 열망하는", pos: "a.", phonetic: "/ˈæŋkʃəs/", example: "Don't feel anxious before quizzes." },
  "apartment": { meaning: "아파트", pos: "n.", phonetic: "/əˈpɑːrtmənt/", example: "Live in a quiet apartment building." },
  "apartment building": { meaning: "아파트 단지, 아파트 건물", pos: "n.", phonetic: "/əˈpɑːrtmənt ˈbɪldɪŋ/", example: "They moved into a modern apartment building near the station." },
  "apartment key": { meaning: "아파트 열쇠", pos: "n.", phonetic: "/əˈpɑːrtmənt kiː/", example: "Turn the apartment key in the front door lock." },
  "aperitif": { meaning: "식전주", pos: "n.", phonetic: "/əˌperəˈtiːf/", example: "Enjoy a light aperitif before dinner." },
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
  "appetizer": { meaning: "전채 요리, 에피타이저", pos: "n.", phonetic: "/ˈæpɪtaɪzər/", example: "We ordered garlic bread as our appetizer." },
  "applause": { meaning: "박수갈채, 칭찬", pos: "n.", phonetic: "/əˈplɔːz/", example: "Classmates burst into enthusiastic applause." },
  "apple": { meaning: "사과", pos: "n.", phonetic: "/ˈæpl/", example: "An apple a day keeps the doctor away." },
  "apple cider": { meaning: "사과 주스, 애플 사이다", pos: "n.", phonetic: "/ˈæpl ˈsaɪdər/", example: "Warm spiced apple cider is great in autumn." },
  "apple cider glass": { meaning: "애플 사이다 한 잔", pos: "n.", phonetic: "/ˈæpl ˈsaɪdər ɡlæs/", example: "Enjoy a cold sparkling apple cider glass." },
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
  "apricot pastry": { meaning: "살구 페이스트리", pos: "n.", phonetic: "/ˈeɪprɪkɑːt ˈpeɪstri/", example: "Savor a warm fruit apricot pastry for dessert." },
  "apron": { meaning: "앞치마", pos: "n.", phonetic: "/ˈeɪprən/", example: "Wear a clean cooking apron in the kitchen." },
  "aquarium": { meaning: "수족관, 아쿠아리움", pos: "n.", phonetic: "/əˈkweriəm/", example: "See colorful exotic fish at the aquarium." },
  "aquarium ticket": { meaning: "수족관 입장권", pos: "n.", phonetic: "/əˈkweriəm ˈtɪkɪt/", example: "Buy family discount aquarium tickets online." },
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
  "aroma candle": { meaning: "향초, 아로마 캔들", pos: "n.", phonetic: "/əˈroʊmə ˈkændl/", example: "Light a soothing scented aroma candle in the evening." },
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
  "art gallery": { meaning: "미술관, 화랑", pos: "n.", phonetic: "/ˈɑːrt ˈɡæləri/", example: "We admired contemporary paintings in the local art gallery." },
  "art museum ticket": { meaning: "미술관 입장권", pos: "n.", phonetic: "/ˈɑːrt mjuˈziːəm ˈtɪkɪt/", example: "Show your student art museum ticket at the door." },
  "artery": { meaning: "동맥, 주요 간선도로", pos: "n.", phonetic: "/ˈɑːrtəri/", example: "Arteries carry oxygenated blood from the heart." },
  "article": { meaning: "기사, 조항, 물품, 관사", pos: "n.", phonetic: "/ˈɑːrtɪkl/", example: "Read an informative science magazine article." },
  "articulate": { meaning: "또렷이 말하다; 명확한", pos: "v./a.", phonetic: "/ɑːrˈtɪkjuleɪt/", example: "Articulate your thoughts with clarity." },
  "artifact": { meaning: "유물, 가공품", pos: "n.", phonetic: "/ˈɑːrtɪfækt/", example: "Ancient bronze artifacts in the museum." },
  "artificial": { meaning: "인공의, 모조의", pos: "a.", phonetic: "/ˌɑːrtɪˈfɪʃl/", example: "Artificial intelligence transforms learning." },
  "artillery": { meaning: "대포, 포병대", pos: "n.", phonetic: "/ɑːrˈtɪləri/", example: "Military defense artillery units." },
  "artisan": { meaning: "장인, 기능공", pos: "n.", phonetic: "/ˈɑːrtəzn/", example: "Skilled ceramic artisans craft pottery." },
  "artisan bakery": { meaning: "수제 베이커리", pos: "n.", phonetic: "/ˈɑːrtəzn ˈbeɪkəri/", example: "Buy sourdough bread from the artisan bakery." },
  "artisan bread": { meaning: "장인 수제 빵", pos: "n.", phonetic: "/ˈɑːrtəzn bred/", example: "Buy fresh sourdough artisan bread from the bakery." },
  "artist": { meaning: "예술가, 미술가", pos: "n.", phonetic: "/ˈɑːrtɪst/", example: "The artist painted a beautiful portrait." },
  "artistic": { meaning: "예술적인, 기교 있는", pos: "a.", phonetic: "/ɑːrˈtɪstɪk/", example: "Cultivate your personal artistic talents." },
  "arugula": { meaning: "루콜라(채소)", pos: "n.", phonetic: "/əˈruːɡjələ/", example: "Top the thin-crust pizza with fresh arugula." },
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
  "atm machine": { meaning: "현금인출기, ATM", pos: "n.", phonetic: "/ˌeɪ tiː ˈem məˈʃiːn/", example: "Find an ATM machine to withdraw foreign currency." },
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
  "avocado dip": { meaning: "아보카도 딥", pos: "n.", phonetic: "/ˌævəˈkɑːdoʊ dɪp/", example: "Dip salted corn chips into creamy avocado dip." },
  "avocado toast": { meaning: "아보카도 토스트", pos: "n.", phonetic: "/ˌævəˈkɑːdoʊ toʊst/", example: "She ordered poached eggs on avocado toast for brunch." },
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
  "baby carriage": { meaning: "유모차", pos: "n.", phonetic: "/ˈbeɪbi ˈkærɪdʒ/", example: "Push the sleeping baby carriage through the park." },
  "baby lotion": { meaning: "유아용 로션", pos: "n.", phonetic: "/ˈbeɪbi ˈloʊʃn/", example: "Rub gentle moisturizing baby lotion onto delicate skin." },
  "babysitter": { meaning: "베이비시터, 아이 돌보미", pos: "n.", phonetic: "/ˈbeɪbisɪtər/", example: "Hire a reliable babysitter for Friday evening." },
  "backpack pocket": { meaning: "배낭 주머니", pos: "n.", phonetic: "/ˈbækpæk ˈpɑːkɪt/", example: "Zip your passport inside the secure backpack pocket." },
  "backpacking": { meaning: "배낭여행", pos: "n.", phonetic: "/ˈbækpækɪŋ/", example: "He spent his summer backpacking across Europe." },
  "bad": { meaning: "나쁜, 서투른", pos: "a.", phonetic: "/bæd/", example: "Smoking is bad for your health." },
  "badge": { meaning: "배지, 표장, 휘장", pos: "n.", phonetic: "/bædʒ/", example: "Wear your school emblem badge." },
  "baffle": { meaning: "당황하게 하다, 어리둥절하게 하다", pos: "v.", phonetic: "/ˈbæfl/", example: "The riddle baffled all students." },
  "bag": { meaning: "가방, 자루", pos: "n.", phonetic: "/bæɡ/", example: "Pack books into your school bag." },
  "baggage": { meaning: "수하물, 짐", pos: "n.", phonetic: "/ˈbæɡɪdʒ/", example: "Claim baggage at the airport terminal." },
  "baggage drop": { meaning: "수하물 위탁 구역", pos: "n.", phonetic: "/ˈbæɡɪdʒ drɑːp/", example: "Drop checked bags at the automated baggage drop kiosk." },
  "baguette": { meaning: "바게트 빵", pos: "n.", phonetic: "/bæˈɡet/", example: "Buy a warm crispy baguette for breakfast." },
  "bail": { meaning: "보석금; 보석으로 풀어주다", pos: "n./v.", phonetic: "/beɪl/", example: "Release the suspect on bail." },
  "bait": { meaning: "미끼; 미끼를 놓다", pos: "n./v.", phonetic: "/beɪt/", example: "Fishermen put bait on hooks." },
  "bake": { meaning: "굽다, 빵을 굽다", pos: "v.", phonetic: "/beɪk/", example: "Bake fresh whole wheat bread." },
  "baked beef": { meaning: "baked beef 요리", pos: "n.", phonetic: "/baked beef/", example: "Order delicious baked beef at the restaurant." },
  "baked bread": { meaning: "baked bread 요리", pos: "n.", phonetic: "/baked bread/", example: "Order delicious baked bread at the restaurant." },
  "baked burger": { meaning: "baked burger 요리", pos: "n.", phonetic: "/baked burger/", example: "Order delicious baked burger at the restaurant." },
  "baked chicken": { meaning: "baked chicken 요리", pos: "n.", phonetic: "/baked chicken/", example: "Order delicious baked chicken at the restaurant." },
  "baked crepe": { meaning: "baked crepe 요리", pos: "n.", phonetic: "/baked crepe/", example: "Order delicious baked crepe at the restaurant." },
  "baked curry": { meaning: "baked curry 요리", pos: "n.", phonetic: "/baked curry/", example: "Order delicious baked curry at the restaurant." },
  "baked noodle": { meaning: "baked noodle 요리", pos: "n.", phonetic: "/baked noodle/", example: "Order delicious baked noodle at the restaurant." },
  "baked pasta": { meaning: "baked pasta 요리", pos: "n.", phonetic: "/baked pasta/", example: "Order delicious baked pasta at the restaurant." },
  "baked pizza": { meaning: "baked pizza 요리", pos: "n.", phonetic: "/baked pizza/", example: "Order delicious baked pizza at the restaurant." },
  "baked pork": { meaning: "baked pork 요리", pos: "n.", phonetic: "/baked pork/", example: "Order delicious baked pork at the restaurant." },
  "baked potato": { meaning: "구운 감자", pos: "n.", phonetic: "/beɪkt pəˈteɪtoʊ/", example: "Serve steak with a buttered baked potato." },
  "baked rice": { meaning: "baked rice 요리", pos: "n.", phonetic: "/baked rice/", example: "Order delicious baked rice at the restaurant." },
  "baked salad": { meaning: "baked salad 요리", pos: "n.", phonetic: "/baked salad/", example: "Order delicious baked salad at the restaurant." },
  "baked salmon": { meaning: "baked salmon 요리", pos: "n.", phonetic: "/baked salmon/", example: "Order delicious baked salmon at the restaurant." },
  "baked sandwich": { meaning: "baked sandwich 요리", pos: "n.", phonetic: "/baked sandwich/", example: "Order delicious baked sandwich at the restaurant." },
  "baked shrimp": { meaning: "baked shrimp 요리", pos: "n.", phonetic: "/baked shrimp/", example: "Order delicious baked shrimp at the restaurant." },
  "baked soup": { meaning: "baked soup 요리", pos: "n.", phonetic: "/baked soup/", example: "Order delicious baked soup at the restaurant." },
  "baked taco": { meaning: "baked taco 요리", pos: "n.", phonetic: "/baked taco/", example: "Order delicious baked taco at the restaurant." },
  "baked tofu": { meaning: "baked tofu 요리", pos: "n.", phonetic: "/baked tofu/", example: "Order delicious baked tofu at the restaurant." },
  "baked veggie": { meaning: "baked veggie 요리", pos: "n.", phonetic: "/baked veggie/", example: "Order delicious baked veggie at the restaurant." },
  "baked waffle": { meaning: "baked waffle 요리", pos: "n.", phonetic: "/baked waffle/", example: "Order delicious baked waffle at the restaurant." },
  "baker": { meaning: "제빵사, 빵집 주인", pos: "n.", phonetic: "/ˈbeɪkər/", example: "The baker bakes fresh bread every dawn." },
  "bakery": { meaning: "빵집, 제과점", pos: "n.", phonetic: "/ˈbeɪkəri/", example: "Buy warm croissants at the local bakery." },
  "bakery basket": { meaning: "bakery basket (일상·여행 표현)", pos: "n.", phonetic: "/bakery basket/", example: "Enjoy the wonderful bakery basket during your trip." },
  "bakery booth": { meaning: "bakery booth (일상·여행 표현)", pos: "n.", phonetic: "/bakery booth/", example: "Enjoy the wonderful bakery booth during your trip." },
  "bakery breeze": { meaning: "bakery breeze (일상·여행 표현)", pos: "n.", phonetic: "/bakery breeze/", example: "Enjoy the wonderful bakery breeze during your trip." },
  "bakery buffet": { meaning: "bakery buffet (일상·여행 표현)", pos: "n.", phonetic: "/bakery buffet/", example: "Enjoy the wonderful bakery buffet during your trip." },
  "bakery cafe": { meaning: "bakery cafe (일상·여행 표현)", pos: "n.", phonetic: "/bakery cafe/", example: "Enjoy the wonderful bakery cafe during your trip." },
  "bakery card": { meaning: "bakery card (일상·여행 표현)", pos: "n.", phonetic: "/bakery card/", example: "Enjoy the wonderful bakery card during your trip." },
  "bakery corner": { meaning: "bakery corner (일상·여행 표현)", pos: "n.", phonetic: "/bakery corner/", example: "Enjoy the wonderful bakery corner during your trip." },
  "bakery counter": { meaning: "빵집 계산대/진열대", pos: "n.", phonetic: "/bakery counter/", example: "Enjoy the wonderful bakery counter during your trip." },
  "bakery deck": { meaning: "bakery deck (일상·여행 표현)", pos: "n.", phonetic: "/bakery deck/", example: "Enjoy the wonderful bakery deck during your trip." },
  "bakery express": { meaning: "bakery express (일상·여행 표현)", pos: "n.", phonetic: "/bakery express/", example: "Enjoy the wonderful bakery express during your trip." },
  "bakery fare": { meaning: "bakery fare (일상·여행 표현)", pos: "n.", phonetic: "/bakery fare/", example: "Enjoy the wonderful bakery fare during your trip." },
  "bakery guide": { meaning: "bakery guide (일상·여행 표현)", pos: "n.", phonetic: "/bakery guide/", example: "Enjoy the wonderful bakery guide during your trip." },
  "bakery kiosk": { meaning: "bakery kiosk (일상·여행 표현)", pos: "n.", phonetic: "/bakery kiosk/", example: "Enjoy the wonderful bakery kiosk during your trip." },
  "bakery line": { meaning: "bakery line (일상·여행 표현)", pos: "n.", phonetic: "/bakery line/", example: "Enjoy the wonderful bakery line during your trip." },
  "bakery lounge": { meaning: "bakery lounge (일상·여행 표현)", pos: "n.", phonetic: "/bakery lounge/", example: "Enjoy the wonderful bakery lounge during your trip." },
  "bakery market": { meaning: "bakery market (일상·여행 표현)", pos: "n.", phonetic: "/bakery market/", example: "Enjoy the wonderful bakery market during your trip." },
  "bakery pass": { meaning: "bakery pass (일상·여행 표현)", pos: "n.", phonetic: "/bakery pass/", example: "Enjoy the wonderful bakery pass during your trip." },
  "bakery platter": { meaning: "bakery platter (일상·여행 표현)", pos: "n.", phonetic: "/bakery platter/", example: "Enjoy the wonderful bakery platter during your trip." },
  "bakery room": { meaning: "bakery room (일상·여행 표현)", pos: "n.", phonetic: "/bakery room/", example: "Enjoy the wonderful bakery room during your trip." },
  "bakery shuttle": { meaning: "bakery shuttle (일상·여행 표현)", pos: "n.", phonetic: "/bakery shuttle/", example: "Enjoy the wonderful bakery shuttle during your trip." },
  "bakery special": { meaning: "bakery special (일상·여행 표현)", pos: "n.", phonetic: "/bakery special/", example: "Enjoy the wonderful bakery special during your trip." },
  "bakery spot": { meaning: "bakery spot (일상·여행 표현)", pos: "n.", phonetic: "/bakery spot/", example: "Enjoy the wonderful bakery spot during your trip." },
  "bakery station": { meaning: "bakery station (일상·여행 표현)", pos: "n.", phonetic: "/bakery station/", example: "Enjoy the wonderful bakery station during your trip." },
  "bakery suite": { meaning: "bakery suite (일상·여행 표현)", pos: "n.", phonetic: "/bakery suite/", example: "Enjoy the wonderful bakery suite during your trip." },
  "bakery table": { meaning: "bakery table (일상·여행 표현)", pos: "n.", phonetic: "/bakery table/", example: "Enjoy the wonderful bakery table during your trip." },
  "bakery ticket": { meaning: "bakery ticket (일상·여행 표현)", pos: "n.", phonetic: "/bakery ticket/", example: "Enjoy the wonderful bakery ticket during your trip." },
  "bakery tour": { meaning: "bakery tour (일상·여행 표현)", pos: "n.", phonetic: "/bakery tour/", example: "Enjoy the wonderful bakery tour during your trip." },
  "bakery trail": { meaning: "bakery trail (일상·여행 표현)", pos: "n.", phonetic: "/bakery trail/", example: "Enjoy the wonderful bakery trail during your trip." },
  "bakery view": { meaning: "bakery view (일상·여행 표현)", pos: "n.", phonetic: "/bakery view/", example: "Enjoy the wonderful bakery view during your trip." },
  "bakery walk": { meaning: "bakery walk (일상·여행 표현)", pos: "n.", phonetic: "/bakery walk/", example: "Enjoy the wonderful bakery walk during your trip." },
  "balance": { meaning: "균형, 잔고; 균형을 잡다", pos: "n./v.", phonetic: "/ˈbæləns/", example: "Maintain a healthy study-life balance." },
  "balcony": { meaning: "발코니, 베란다", pos: "n.", phonetic: "/ˈbælkəni/", example: "Watch the morning sunrise from the balcony." },
  "balcony door": { meaning: "발코니 문", pos: "n.", phonetic: "/ˈbælkəni dɔːr/", example: "Slide open the glass balcony door to feel the sea breeze." },
  "balcony view": { meaning: "발코니 전망", pos: "n.", phonetic: "/ˈbælkəni vjuː/", example: "Enjoy the sunset from the balcony view." },
  "bald": { meaning: "대머리의, 민숭민숭한", pos: "a.", phonetic: "/bɔːld/", example: "The majestic American bald eagle." },
  "ball": { meaning: "공, 무도회", pos: "n.", phonetic: "/bɔːl/", example: "Pass the soccer ball accurately." },
  "ballad": { meaning: "발라드, 서정 가요", pos: "n.", phonetic: "/ˈbæləd/", example: "Sing a gentle acoustic ballad." },
  "ballet": { meaning: "발레, 발레단", pos: "n.", phonetic: "/bæˈleɪ/", example: "Perform graceful classical ballet." },
  "balloon": { meaning: "풍선, 기구", pos: "n.", phonetic: "/bəˈluːn/", example: "Colorful birthday party balloons." },
  "ballot": { meaning: "투표용지, 무기명 투표; 투표하다", pos: "n./v.", phonetic: "/ˈbælət/", example: "Cast your secret ballot in student elections." },
  "ballpoint pen": { meaning: "볼펜", pos: "n.", phonetic: "/ˈbɔːlpɔɪnt pen/", example: "Borrow a black ballpoint pen to fill out the form." },
  "bamboo": { meaning: "대나무", pos: "n.", phonetic: "/ˌbæmˈbuː/", example: "Pandas eat fresh bamboo leaves." },
  "ban": { meaning: "금지하다; 금지령", pos: "v./n.", phonetic: "/bæn/", example: "Ban smartphone distractions during exams." },
  "banana": { meaning: "바나나", pos: "n.", phonetic: "/bəˈnænə/", example: "Bananas are rich in potassium." },
  "banana split": { meaning: "바나나 스플릿(디저트)", pos: "n.", phonetic: "/bəˈnænə splɪt/", example: "Share a chocolate banana split ice cream." },
  "banana split sundae": { meaning: "바나나 스플릿 선데", pos: "n.", phonetic: "/bəˈnænə splɪt ˈsʌndeɪ/", example: "Top a banana split sundae with whipped cream and cherry." },
  "bandage": { meaning: "붕대; 붕대를 감다", pos: "n./v.", phonetic: "/ˈbændɪdʒ/", example: "Wrap a clean bandage around the cut." },
  "band-aid": { meaning: "일회용 반창고", pos: "n.", phonetic: "/ˈbænd eɪd/", example: "Put a band-aid on your blistered heel." },
  "bandit": { meaning: "강도, 노상강도", pos: "n.", phonetic: "/ˈbændɪt/", example: "The sheriff chased the desert bandit." },
  "bang": { meaning: "쾅 치다; 쾅 소리", pos: "v./n.", phonetic: "/bæŋ/", example: "The door slammed with a loud bang." },
  "bank": { meaning: "은행, 둑, 강가", pos: "n.", phonetic: "/bæŋk/", example: "Deposit savings in the bank." },
  "banker": { meaning: "은행가, 은행원", pos: "n.", phonetic: "/ˈbæŋkər/", example: "The banker gave financial advice." },
  "bankruptcy": { meaning: "파산, 도산", pos: "n.", phonetic: "/ˈbæŋkrəptsi/", example: "Prevent corporate bankruptcy through reform." },
  "banner": { meaning: "현수막, 배너, 기", pos: "n.", phonetic: "/ˈbænər/", example: "Hang a welcome banner in the lobby." },
  "banquet": { meaning: "연회, 만찬", pos: "n.", phonetic: "/ˈbæŋkwɪt/", example: "Attend the annual school banquet." },
  "bar": { meaning: "막대기, 장애물, 바; 막다", pos: "n./v.", phonetic: "/bɑːr/", example: "Raise the high jump bar." },
  "barbecue": { meaning: "바비큐; 바비큐 파티를 하다", pos: "n./v.", phonetic: "/ˈbɑːrbɪkjuː/", example: "Enjoy a weekend family barbecue." },
  "barbecue grill": { meaning: "바비큐 그릴", pos: "n.", phonetic: "/ˈbɑːrbɪkjuː ɡrɪl/", example: "Clean the barbecue grill before cooking meat." },
  "barber": { meaning: "이발사", pos: "n.", phonetic: "/ˈbɑːrbər/", example: "Get a neat haircut at the barber shop." },
  "bare": { meaning: "발가벗은, 순전한, 헐벗은", pos: "a.", phonetic: "/ber/", example: "Walk barefoot on the soft carpet." },
  "barely": { meaning: "간신히, 겨우, 거의 ~않다", pos: "ad.", phonetic: "/ˈberli/", example: "He barely made it on time." },
  "bargain": { meaning: "특가품, 흥정; 흥정하다", pos: "n./v.", phonetic: "/ˈbɑːrɡən/", example: "Buy great books at bargain prices." },
  "barista": { meaning: "바리스타", pos: "n.", phonetic: "/bəˈriːstə/", example: "The skilled barista made beautiful latte art." },
  "bark": { meaning: "짖다; 나무껍질", pos: "v./n.", phonetic: "/bɑːrk/", example: "The guard dog barks at strangers." },
  "barn": { meaning: "헛간, 외양간", pos: "n.", phonetic: "/bɑːrn/", example: "Store golden hay in the barn." },
  "barometer": { meaning: "기압계, 지표", pos: "n.", phonetic: "/bəˈrɑːmɪtər/", example: "Reading scores are a barometer of learning." },
  "barrel": { meaning: "통, 배럴 (약 159리터)", pos: "n.", phonetic: "/ˈbærəl/", example: "A wooden barrel filled with clean water." },
  "barren": { meaning: "황폐한, 불모의, 열매를 맺지 못하는", pos: "a.", phonetic: "/ˈbærən/", example: "Turn barren land into green gardens." },
  "barrier": { meaning: "장벽, 장애물", pos: "n.", phonetic: "/ˈbæriər/", example: "Break down language barriers." },
  "barter": { meaning: "물물교환하다; 물물교환", pos: "v./n.", phonetic: "/ˈbɑːrtər/", example: "Ancient traders bartered salt for silk." },
  "base": { meaning: "기초, 토대; 기반을 두다", pos: "n./v.", phonetic: "/beɪs/", example: "Build a solid foundational base." },
  "baseball": { meaning: "야구, 야구공", pos: "n.", phonetic: "/ˈbeɪsbɔːl/", example: "Play baseball after school." },
  "baseball cap": { meaning: "야구 모자, 캡 모자", pos: "n.", phonetic: "/ˈbeɪsbɔːl kæp/", example: "Wear a baseball cap to block sunlight." },
  "basement": { meaning: "지하실, 지하층", pos: "n.", phonetic: "/ˈbeɪsmənt/", example: "Practice music in the soundproof basement." },
  "basic": { meaning: "기본적인, 기초의", pos: "a.", phonetic: "/ˈbeɪsɪk/", example: "Master basic 3,000 vocabulary words." },
  "basin": { meaning: "대야, 분지, 유역", pos: "n.", phonetic: "/ˈbeɪsn/", example: "The Amazon river basin ecosystem." },
  "basis": { meaning: "근거, 기초, 기준", pos: "n.", phonetic: "/ˈbeɪsɪs/", example: "Practice on a daily regular basis." },
  "basket": { meaning: "바구니, 바스켓", pos: "n.", phonetic: "/ˈbæskɪt/", example: "A basket full of fresh red apples." },
  "basketball": { meaning: "농구, 농구공", pos: "n.", phonetic: "/ˈbæskɪtbɔːl/", example: "Shoot a basketball into the hoop." },
  "batch": { meaning: "한 묶음, 일괄 처리; 일괄 처리하다", pos: "n./v.", phonetic: "/bætʃ/", example: "A fresh batch of warm cookies." },
  "bath": { meaning: "목욕, 욕조", pos: "n.", phonetic: "/bæθ/", example: "Take a warm bath before bedtime." },
  "bath mat": { meaning: "욕실 발매트", pos: "n.", phonetic: "/ˈbæθ mæt/", example: "Step on the soft bath mat after taking a shower." },
  "bathrobe": { meaning: "목욕 가운", pos: "n.", phonetic: "/ˈbæθroʊb/", example: "Wrap yourself in a warm cotton bathrobe." },
  "bathroom": { meaning: "화장실, 욕실", pos: "n.", phonetic: "/ˈbæθruːm/", example: "Wash your hands in the bathroom." },
  "battery": { meaning: "배터리, 건전지", pos: "n.", phonetic: "/ˈbætəri/", example: "Recharge your smartphone battery." },
  "battle": { meaning: "전투, 투쟁; 싸우다", pos: "n./v.", phonetic: "/ˈbætl/", example: "Win the battle against procrastination." },
  "bay": { meaning: "만(바다), 구역", pos: "n.", phonetic: "/beɪ/", example: "Ships anchor peacefully in the bay." },
  "beach": { meaning: "해변, 바닷가", pos: "n.", phonetic: "/biːtʃ/", example: "Build sandcastles on the sunny beach." },
  "beach basket": { meaning: "beach basket (일상·여행 표현)", pos: "n.", phonetic: "/beach basket/", example: "Enjoy the wonderful beach basket during your trip." },
  "beach booth": { meaning: "beach booth (일상·여행 표현)", pos: "n.", phonetic: "/beach booth/", example: "Enjoy the wonderful beach booth during your trip." },
  "beach breeze": { meaning: "beach breeze (일상·여행 표현)", pos: "n.", phonetic: "/beach breeze/", example: "Enjoy the wonderful beach breeze during your trip." },
  "beach buffet": { meaning: "beach buffet (일상·여행 표현)", pos: "n.", phonetic: "/beach buffet/", example: "Enjoy the wonderful beach buffet during your trip." },
  "beach cafe": { meaning: "beach cafe (일상·여행 표현)", pos: "n.", phonetic: "/beach cafe/", example: "Enjoy the wonderful beach cafe during your trip." },
  "beach card": { meaning: "beach card (일상·여행 표현)", pos: "n.", phonetic: "/beach card/", example: "Enjoy the wonderful beach card during your trip." },
  "beach corner": { meaning: "beach corner (일상·여행 표현)", pos: "n.", phonetic: "/beach corner/", example: "Enjoy the wonderful beach corner during your trip." },
  "beach counter": { meaning: "beach counter (일상·여행 표현)", pos: "n.", phonetic: "/beach counter/", example: "Enjoy the wonderful beach counter during your trip." },
  "beach deck": { meaning: "beach deck (일상·여행 표현)", pos: "n.", phonetic: "/beach deck/", example: "Enjoy the wonderful beach deck during your trip." },
  "beach express": { meaning: "beach express (일상·여행 표현)", pos: "n.", phonetic: "/beach express/", example: "Enjoy the wonderful beach express during your trip." },
  "beach fare": { meaning: "beach fare (일상·여행 표현)", pos: "n.", phonetic: "/beach fare/", example: "Enjoy the wonderful beach fare during your trip." },
  "beach guide": { meaning: "beach guide (일상·여행 표현)", pos: "n.", phonetic: "/beach guide/", example: "Enjoy the wonderful beach guide during your trip." },
  "beach kiosk": { meaning: "beach kiosk (일상·여행 표현)", pos: "n.", phonetic: "/beach kiosk/", example: "Enjoy the wonderful beach kiosk during your trip." },
  "beach line": { meaning: "beach line (일상·여행 표현)", pos: "n.", phonetic: "/beach line/", example: "Enjoy the wonderful beach line during your trip." },
  "beach lounge": { meaning: "beach lounge (일상·여행 표현)", pos: "n.", phonetic: "/beach lounge/", example: "Enjoy the wonderful beach lounge during your trip." },
  "beach market": { meaning: "beach market (일상·여행 표현)", pos: "n.", phonetic: "/beach market/", example: "Enjoy the wonderful beach market during your trip." },
  "beach pass": { meaning: "beach pass (일상·여행 표현)", pos: "n.", phonetic: "/beach pass/", example: "Enjoy the wonderful beach pass during your trip." },
  "beach platter": { meaning: "beach platter (일상·여행 표현)", pos: "n.", phonetic: "/beach platter/", example: "Enjoy the wonderful beach platter during your trip." },
  "beach resort": { meaning: "해변 휴양지", pos: "n.", phonetic: "/ˈbiːtʃ rɪˈzɔːrt/", example: "Stay at a tropical beach resort with ocean views." },
  "beach room": { meaning: "beach room (일상·여행 표현)", pos: "n.", phonetic: "/beach room/", example: "Enjoy the wonderful beach room during your trip." },
  "beach shuttle": { meaning: "beach shuttle (일상·여행 표현)", pos: "n.", phonetic: "/beach shuttle/", example: "Enjoy the wonderful beach shuttle during your trip." },
  "beach special": { meaning: "beach special (일상·여행 표현)", pos: "n.", phonetic: "/beach special/", example: "Enjoy the wonderful beach special during your trip." },
  "beach spot": { meaning: "beach spot (일상·여행 표현)", pos: "n.", phonetic: "/beach spot/", example: "Enjoy the wonderful beach spot during your trip." },
  "beach station": { meaning: "beach station (일상·여행 표현)", pos: "n.", phonetic: "/beach station/", example: "Enjoy the wonderful beach station during your trip." },
  "beach suite": { meaning: "beach suite (일상·여행 표현)", pos: "n.", phonetic: "/beach suite/", example: "Enjoy the wonderful beach suite during your trip." },
  "beach table": { meaning: "beach table (일상·여행 표현)", pos: "n.", phonetic: "/beach table/", example: "Enjoy the wonderful beach table during your trip." },
  "beach ticket": { meaning: "beach ticket (일상·여행 표현)", pos: "n.", phonetic: "/beach ticket/", example: "Enjoy the wonderful beach ticket during your trip." },
  "beach tour": { meaning: "beach tour (일상·여행 표현)", pos: "n.", phonetic: "/beach tour/", example: "Enjoy the wonderful beach tour during your trip." },
  "beach trail": { meaning: "beach trail (일상·여행 표현)", pos: "n.", phonetic: "/beach trail/", example: "Enjoy the wonderful beach trail during your trip." },
  "beach umbrella": { meaning: "파라솔, 비치 파라솔", pos: "n.", phonetic: "/ˈbiːtʃ ʌmˈbrelə/", example: "Rent a beach umbrella to sit in the shade." },
  "beach view": { meaning: "beach view (일상·여행 표현)", pos: "n.", phonetic: "/beach view/", example: "Enjoy the wonderful beach view during your trip." },
  "beach walk": { meaning: "beach walk (일상·여행 표현)", pos: "n.", phonetic: "/beach walk/", example: "Enjoy the wonderful beach walk during your trip." },
  "beacon": { meaning: "봉화, 신호등, 지침", pos: "n.", phonetic: "/ˈbiːkən/", example: "Education is a beacon of hope." },
  "bead": { meaning: "구슬, 방울", pos: "n.", phonetic: "/biːd/", example: "Make a necklace with glass beads." },
  "beak": { meaning: "새의 부리", pos: "n.", phonetic: "/biːk/", example: "The parrot cracked seeds with its beak." },
  "beam": { meaning: "빛줄기, 대들보; 환하게 미소 짓다", pos: "n./v.", phonetic: "/biːm/", example: "Sunlight beams through the window." },
  "bean": { meaning: "콩", pos: "n.", phonetic: "/biːn/", example: "Soybeans are rich in healthy protein." },
  "bean sprout": { meaning: "콩나물, 숙주나물", pos: "n.", phonetic: "/ˈbiːn spraʊt/", example: "Add crunchy bean sprouts to hot noodle soup." },
  "bear": { meaning: "견디다, 품다; 곰", pos: "v./n.", phonetic: "/ber/", example: "Bear in mind that quality matters." },
  "beard": { meaning: "턱수염", pos: "n.", phonetic: "/bɪrd/", example: "Grandfather has a neat white beard." },
  "beast": { meaning: "짐승, 야수", pos: "n.", phonetic: "/biːst/", example: "Beauty and the Beast fairy tale." },
  "beat": { meaning: "때리다, 이기다, 고동치다; 박자", pos: "v./n.", phonetic: "/biːt/", example: "My heart beats with excitement." },
  "beautiful": { meaning: "아름다운, 훌륭한", pos: "a.", phonetic: "/ˈbjuːtɪfl/", example: "A beautiful rainbow after the rain." },
  "beauty": { meaning: "아름다움, 미, 미인", pos: "n.", phonetic: "/ˈbjuːti/", example: "Appreciate the natural beauty of flowers." },
  "become": { meaning: "~이 되다, 어울리다", pos: "v.", phonetic: "/bɪˈkʌm/", example: "She wants to become a doctor." },
  "bed": { meaning: "침대, 바닥", pos: "n.", phonetic: "/bed/", example: "Go to bed early to stay healthy." },
  "bed and breakfast": { meaning: "민박, B&B 숙소", pos: "n.", phonetic: "/ˌbed ən ˈbrekfəst/", example: "Stay at a cozy country bed and breakfast." },
  "bedroom": { meaning: "침실, 방", pos: "n.", phonetic: "/ˈbedruːm/", example: "Keep your bedroom neat and tidy." },
  "beef": { meaning: "쇠고기, 소고기", pos: "n.", phonetic: "/biːf/", example: "Korean beef is world-renowned." },
  "beef jerky": { meaning: "소고기 육포", pos: "n.", phonetic: "/ˈbiːf ˈdʒɜːrki/", example: "Pack beef jerky as a high-protein trail snack." },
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
  "bellhop": { meaning: "벨보이, 호텔 짐꾼", pos: "n.", phonetic: "/ˈbelhɑːp/", example: "The bellhop carried our heavy suitcases upstairs." },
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
  "bicycle helmet": { meaning: "자전거 헬멧", pos: "n.", phonetic: "/ˈbaɪsɪkl ˈhelmɪt/", example: "Always strap on your bicycle helmet before riding." },
  "bicycle lane": { meaning: "자전거 전용도로", pos: "n.", phonetic: "/ˈbaɪsɪkl leɪn/", example: "Ride safely along the designated bicycle lane." },
  "bid": { meaning: "입찰하다, 값을 부르다; 입찰", pos: "v./n.", phonetic: "/bɪd/", example: "Bid for the painting at the auction." },
  "big": { meaning: "큰, 커다란, 중요한", pos: "a.", phonetic: "/bɪɡ/", example: "An elephant is a very big animal." },
  "bilingual": { meaning: "이중언어를 구사하는", pos: "a.", phonetic: "/ˌbaɪˈlɪŋɡwəl/", example: "Become fluent and bilingual in English." },
  "bill": { meaning: "청구서, 계산서, 지폐, 법안", pos: "n.", phonetic: "/bɪl/", example: "Pay the monthly electricity bill." },
  "billboard": { meaning: "야외 광고판", pos: "n.", phonetic: "/ˈbɪlbɔːrd/", example: "Notice neon billboards in the bustling downtown square." },
  "billion": { meaning: "십억 (1,000,000,000)", pos: "num./n.", phonetic: "/ˈbɪljən/", example: "Earth has over eight billion people." },
  "bin": { meaning: "쓰레기통, 상자", pos: "n.", phonetic: "/bɪn/", example: "Throw recyclable cans into the bin." },
  "bind": { meaning: "묶다, 결속하다, 제본하다", pos: "v.", phonetic: "/baɪnd/", example: "Bind book pages neatly." },
  "biography": { meaning: "전기, 일대기", pos: "n.", phonetic: "/baɪˈɑːɡrəfi/", example: "Read the biography of King Sejong." },
  "biology": { meaning: "생물학", pos: "n.", phonetic: "/baɪˈɑːlədʒi/", example: "Cell division in high school biology." },
  "bird": { meaning: "새, 조류", pos: "n.", phonetic: "/bɜːrd/", example: "Birds sing sweetly in the morning." },
  "birthday": { meaning: "생일", pos: "n.", phonetic: "/ˈbɜːrθdeɪ/", example: "Happy birthday to my dearest friend!" },
  "biscuit": { meaning: "비스킷, 쿠키", pos: "n.", phonetic: "/ˈbɪskɪt/", example: "Enjoy tea with butter biscuits." },
  "bishop": { meaning: "주교, 체스의 비숍", pos: "n.", phonetic: "/ˈbɪʃəp/", example: "Move the bishop across the chessboard." },
  "bistro": { meaning: "작은 식당, 비스트로", pos: "n.", phonetic: "/ˈbiːstroʊ/", example: "Dine at a romantic French bistro." },
  "bistro basket": { meaning: "bistro basket (일상·여행 표현)", pos: "n.", phonetic: "/bistro basket/", example: "Enjoy the wonderful bistro basket during your trip." },
  "bistro booth": { meaning: "bistro booth (일상·여행 표현)", pos: "n.", phonetic: "/bistro booth/", example: "Enjoy the wonderful bistro booth during your trip." },
  "bistro breeze": { meaning: "bistro breeze (일상·여행 표현)", pos: "n.", phonetic: "/bistro breeze/", example: "Enjoy the wonderful bistro breeze during your trip." },
  "bistro buffet": { meaning: "bistro buffet (일상·여행 표현)", pos: "n.", phonetic: "/bistro buffet/", example: "Enjoy the wonderful bistro buffet during your trip." },
  "bistro cafe": { meaning: "bistro cafe (일상·여행 표현)", pos: "n.", phonetic: "/bistro cafe/", example: "Enjoy the wonderful bistro cafe during your trip." },
  "bistro card": { meaning: "bistro card (일상·여행 표현)", pos: "n.", phonetic: "/bistro card/", example: "Enjoy the wonderful bistro card during your trip." },
  "bistro corner": { meaning: "bistro corner (일상·여행 표현)", pos: "n.", phonetic: "/bistro corner/", example: "Enjoy the wonderful bistro corner during your trip." },
  "bistro counter": { meaning: "bistro counter (일상·여행 표현)", pos: "n.", phonetic: "/bistro counter/", example: "Enjoy the wonderful bistro counter during your trip." },
  "bistro deck": { meaning: "bistro deck (일상·여행 표현)", pos: "n.", phonetic: "/bistro deck/", example: "Enjoy the wonderful bistro deck during your trip." },
  "bistro express": { meaning: "bistro express (일상·여행 표현)", pos: "n.", phonetic: "/bistro express/", example: "Enjoy the wonderful bistro express during your trip." },
  "bistro fare": { meaning: "bistro fare (일상·여행 표현)", pos: "n.", phonetic: "/bistro fare/", example: "Enjoy the wonderful bistro fare during your trip." },
  "bistro guide": { meaning: "bistro guide (일상·여행 표현)", pos: "n.", phonetic: "/bistro guide/", example: "Enjoy the wonderful bistro guide during your trip." },
  "bistro kiosk": { meaning: "bistro kiosk (일상·여행 표현)", pos: "n.", phonetic: "/bistro kiosk/", example: "Enjoy the wonderful bistro kiosk during your trip." },
  "bistro line": { meaning: "bistro line (일상·여행 표현)", pos: "n.", phonetic: "/bistro line/", example: "Enjoy the wonderful bistro line during your trip." },
  "bistro lounge": { meaning: "bistro lounge (일상·여행 표현)", pos: "n.", phonetic: "/bistro lounge/", example: "Enjoy the wonderful bistro lounge during your trip." },
  "bistro market": { meaning: "bistro market (일상·여행 표현)", pos: "n.", phonetic: "/bistro market/", example: "Enjoy the wonderful bistro market during your trip." },
  "bistro pass": { meaning: "bistro pass (일상·여행 표현)", pos: "n.", phonetic: "/bistro pass/", example: "Enjoy the wonderful bistro pass during your trip." },
  "bistro platter": { meaning: "bistro platter (일상·여행 표현)", pos: "n.", phonetic: "/bistro platter/", example: "Enjoy the wonderful bistro platter during your trip." },
  "bistro room": { meaning: "bistro room (일상·여행 표현)", pos: "n.", phonetic: "/bistro room/", example: "Enjoy the wonderful bistro room during your trip." },
  "bistro shuttle": { meaning: "bistro shuttle (일상·여행 표현)", pos: "n.", phonetic: "/bistro shuttle/", example: "Enjoy the wonderful bistro shuttle during your trip." },
  "bistro special": { meaning: "bistro special (일상·여행 표현)", pos: "n.", phonetic: "/bistro special/", example: "Enjoy the wonderful bistro special during your trip." },
  "bistro spot": { meaning: "bistro spot (일상·여행 표현)", pos: "n.", phonetic: "/bistro spot/", example: "Enjoy the wonderful bistro spot during your trip." },
  "bistro station": { meaning: "bistro station (일상·여행 표현)", pos: "n.", phonetic: "/bistro station/", example: "Enjoy the wonderful bistro station during your trip." },
  "bistro suite": { meaning: "bistro suite (일상·여행 표현)", pos: "n.", phonetic: "/bistro suite/", example: "Enjoy the wonderful bistro suite during your trip." },
  "bistro table": { meaning: "bistro table (일상·여행 표현)", pos: "n.", phonetic: "/bistro table/", example: "Enjoy the wonderful bistro table during your trip." },
  "bistro ticket": { meaning: "bistro ticket (일상·여행 표현)", pos: "n.", phonetic: "/bistro ticket/", example: "Enjoy the wonderful bistro ticket during your trip." },
  "bistro tour": { meaning: "bistro tour (일상·여행 표현)", pos: "n.", phonetic: "/bistro tour/", example: "Enjoy the wonderful bistro tour during your trip." },
  "bistro trail": { meaning: "bistro trail (일상·여행 표현)", pos: "n.", phonetic: "/bistro trail/", example: "Enjoy the wonderful bistro trail during your trip." },
  "bistro view": { meaning: "bistro view (일상·여행 표현)", pos: "n.", phonetic: "/bistro view/", example: "Enjoy the wonderful bistro view during your trip." },
  "bistro walk": { meaning: "bistro walk (일상·여행 표현)", pos: "n.", phonetic: "/bistro walk/", example: "Enjoy the wonderful bistro walk during your trip." },
  "bite": { meaning: "물다, 깨물다; 물기, 한 입", pos: "v./n.", phonetic: "/baɪt/", example: "Take a crunchy bite of the red apple." },
  "bitter": { meaning: "쓴, 씁쓸한, 격심한", pos: "a.", phonetic: "/ˈbɪtər/", example: "Good medicine often tastes bitter." },
  "bizarre": { meaning: "기이한, 특이한", pos: "a.", phonetic: "/bɪˈzɑːr/", example: "A bizarre and fascinating sci-fi story." },
  "black": { meaning: "검은, 검은색의; 검은색", pos: "a./n.", phonetic: "/blæk/", example: "Wear a neat black jacket." },
  "black pepper": { meaning: "검은 후추", pos: "n.", phonetic: "/ˌblæk ˈpepər/", example: "Grind fresh black pepper over the salad." },
  "blackout curtain": { meaning: "암막 커튼", pos: "n.", phonetic: "/ˈblækaʊt ˈkɜːrtn/", example: "Close blackout curtains for a deep night sleep." },
  "blade": { meaning: "칼날, 날, 잎새", pos: "n.", phonetic: "/bleɪd/", example: "The sharp blade of safety skates." },
  "blame": { meaning: "비난하다, 탓하다; 비난", pos: "v./n.", phonetic: "/bleɪm/", example: "Don't blame others for your mistakes." },
  "bland": { meaning: "싱거운, 단조로운, 온화한", pos: "a.", phonetic: "/blænd/", example: "Eat bland food when your stomach hurts." },
  "blank": { meaning: "빈칸, 여백; 멍한, 비어있는", pos: "n./a.", phonetic: "/blæŋk/", example: "Fill in the blank with the correct word." },
  "blanket": { meaning: "담요, 이불", pos: "n.", phonetic: "/ˈblæŋkɪt/", example: "Wrap yourself in a cozy blanket." },
  "blast": { meaning: "폭발하다, 돌풍을 일으키다; 폭발", pos: "v./n.", phonetic: "/blæst/", example: "Rockets blast off into outer space." },
  "blaze": { meaning: "활활 타오르다; 불길, 화염", pos: "v./n.", phonetic: "/bleɪz/", example: "Campfires blaze warmly at night." },
  "bleed": { meaning: "피를 흘리다, 번지다", pos: "v.", phonetic: "/bliːd/", example: "Apply pressure when wounds bleed." },
  "blend": { meaning: "혼합하다, 조화되다; 혼합물", pos: "v./n.", phonetic: "/blend/", example: "Blend fruits into a healthy smoothie." },
  "blender": { meaning: "믹서기, 블렌더", pos: "n.", phonetic: "/ˈblendər/", example: "Put bananas and strawberries into the blender." },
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
  "blooming": { meaning: "활짝 핀, 만발한", pos: "a.", phonetic: "/ˈbluːmɪŋ/", example: "Spring cherry blossoms are blooming everywhere." },
  "blossom": { meaning: "꽃이 피다; 꽃, 결실", pos: "v./n.", phonetic: "/ˈblɑːsəm/", example: "Cherry blossoms bloom in April." },
  "blouse": { meaning: "블라우스, 여성용 셔츠", pos: "n.", phonetic: "/blaʊs/", example: "Wear a neat white blouse." },
  "blow": { meaning: "불다, 바람이 불다; 강타, 타격", pos: "v./n.", phonetic: "/bloʊ/", example: "Gentle spring winds blow." },
  "blue": { meaning: "파란, 푸른; 파란색, 우울한", pos: "a./n.", phonetic: "/bluː/", example: "The clear blue ocean." },
  "blueberry": { meaning: "블루베리", pos: "n.", phonetic: "/ˈbluːberi/", example: "Top Greek yogurt with fresh blueberries." },
  "blur": { meaning: "흐리게 하다; 흐릿한 것", pos: "v./n.", phonetic: "/blɜːr/", example: "Raindrops blur the window view." },
  "blush": { meaning: "얼굴을 붉히다; 부끄러움", pos: "v./n.", phonetic: "/blʌʃ/", example: "Blush with happy shyness." },
  "board": { meaning: "판자, 칠판, 위원회; 탑승하다", pos: "n./v.", phonetic: "/bɔːrd/", example: "Board the airplane safely." },
  "boarding gate": { meaning: "탑승구", pos: "n.", phonetic: "/ˈbɔːrdɪŋ ɡeɪt/", example: "Proceed to boarding gate 24 immediately." },
  "boarding pass": { meaning: "탑승권", pos: "n.", phonetic: "/ˈbɔːrdɪŋ pæs/", example: "Have your passport and boarding pass ready." },
  "boast": { meaning: "자랑하다, 뽐내다; 자랑", pos: "v./n.", phonetic: "/boʊst/", example: "Never boast vainly about high marks." },
  "boat": { meaning: "보트, 배", pos: "n.", phonetic: "/boʊt/", example: "Sail a small wooden boat on the lake." },
  "body": { meaning: "몸, 신체, 몸체", pos: "n.", phonetic: "/ˈbɑːdi/", example: "Exercise keeps your body fit." },
  "body lotion": { meaning: "바디 로션", pos: "n.", phonetic: "/ˈbɑːdi ˈloʊʃn/", example: "Apply moisturizing body lotion after bathing." },
  "body wash": { meaning: "바디 워시, 바디 샴푸", pos: "n.", phonetic: "/ˈbɑːdi wɑːʃ/", example: "Use citrus scented body wash in the shower." },
  "boiled egg": { meaning: "삶은 달걀", pos: "n.", phonetic: "/bɔɪld eɡ/", example: "Eat a hard boiled egg for breakfast." },
  "bold": { meaning: "용감한, 대담한, 굵은 서체", pos: "a.", phonetic: "/boʊld/", example: "Take bold steps toward your goals." },
  "boldness": { meaning: "대담함, 용기", pos: "n.", phonetic: "/ˈboʊldnəs/", example: "Action requires courage and boldness." },
  "bolt": { meaning: "볼트, 빗장, 번개; 뛰어나가다", pos: "n./v.", phonetic: "/boʊlt/", example: "Fasten the metal bolt with a wrench." },
  "bomb": { meaning: "폭탄; 폭파하다", pos: "n./v.", phonetic: "/bɑːm/", example: "Volcanic bombs ejected during eruptions." },
  "bon appetit": { meaning: "맛있게 드세요", pos: "idiom", phonetic: "/ˌbɔːn æpəˈtiː/", example: "The waiter bowed and said bon appetit." },
  "bond": { meaning: "유대, 결속, 채권; 결속시키다", pos: "n./v.", phonetic: "/bɑːnd/", example: "Build strong friendship bonds." },
  "bone": { meaning: "뼈, 골격", pos: "n.", phonetic: "/boʊn/", example: "Calcium keeps bones dense and strong." },
  "bonfire": { meaning: "모닥불", pos: "n.", phonetic: "/ˈbɑːnfaɪər/", example: "Roast marshmallows over a beach bonfire." },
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
  "bottled water": { meaning: "생수, 병에 든 물", pos: "n.", phonetic: "/ˈbɑːtld ˈwɔːtər/", example: "Drink cold bottled water on hot hikes." },
  "bottom": { meaning: "바닥, 맨 아래, 기초", pos: "n.", phonetic: "/ˈbɑːtəm/", example: "Start from the bottom and climb up." },
  "bounce": { meaning: "튀다, 바운스하다; 튐", pos: "v./n.", phonetic: "/baʊns/", example: "The basketball bounces on the court." },
  "bound": { meaning: "~행의, 묶인, 꼭 ~하게 되어있는; 튀다", pos: "a./v.", phonetic: "/baʊnd/", example: "Hard work is bound to yield success." },
  "boundary": { meaning: "경계, 한계선", pos: "n.", phonetic: "/ˈbaʊndri/", example: "Respect personal privacy boundaries." },
  "bouquet": { meaning: "꽃다발", pos: "n.", phonetic: "/buˈkeɪ/", example: "Present a flower bouquet at graduation." },
  "boutique hotel": { meaning: "부티크 호텔, 디자인 호텔", pos: "n.", phonetic: "/buːˈtiːk hoʊˈtel/", example: "Stay at an artistic boutique hotel in Paris." },
  "bow": { meaning: "절하다, 숙이다; 활, 리본", pos: "v./n.", phonetic: "/baʊ/", example: "Bow politely to greet your teachers." },
  "bowl": { meaning: "그릇, 사발; 볼링을 치다", pos: "n./v.", phonetic: "/boʊl/", example: "A bowl of warm cereal with milk." },
  "bowling": { meaning: "볼링", pos: "n.", phonetic: "/ˈboʊlɪŋ/", example: "Bowl strikes in bowling." },
  "box": { meaning: "상자, 상자에 넣다; 권투하다", pos: "n./v.", phonetic: "/bɑːks/", example: "Put the toys inside the box." },
  "box office": { meaning: "매표소, 흥행", pos: "n.", phonetic: "/ˈbɑːks ˌɔːfɪs/", example: "Buy cinema tickets at the box office window." },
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
  "breadcrumbs": { meaning: "빵가루", pos: "n.", phonetic: "/ˈbredkrʌmz/", example: "Coat pork chops in seasoned breadcrumbs." },
  "breadstick": { meaning: "브레드스틱(이탈리아 빵)", pos: "n.", phonetic: "/ˈbredstɪk/", example: "Nibble crispy breadsticks while waiting for pasta." },
  "break": { meaning: "부수다, 깨다, 휴식하다; 휴식", pos: "v./n.", phonetic: "/breɪk/", example: "Take a ten-minute study break." },
  "breakdown": { meaning: "고장, 분해, 분석 명세", pos: "n.", phonetic: "/ˈbreɪkdaʊn/", example: "A detailed breakdown of quiz scores." },
  "breakfast": { meaning: "아침 식사", pos: "n.", phonetic: "/ˈbrekfəst/", example: "Never skip your morning breakfast." },
  "breakfast buffet": { meaning: "조식 뷔페", pos: "n.", phonetic: "/ˈbrekfəst bəˈfeɪ/", example: "The hotel breakfast buffet includes pancakes and bacon." },
  "breakthrough": { meaning: "돌파구, 비약적 발전", pos: "n.", phonetic: "/ˈbreɪkθruː/", example: "A scientific medical breakthrough." },
  "breath": { meaning: "숨, 호흡, 입김", pos: "n.", phonetic: "/breθ/", example: "Take a deep calming breath." },
  "breathe": { meaning: "숨을 쉬다, 호흡하다", pos: "v.", phonetic: "/briːð/", example: "Breathe deeply during meditation." },
  "breed": { meaning: "번식시키다, 기르다; 품종", pos: "v./n.", phonetic: "/briːd/", example: "Patience breeds steady mastery." },
  "breeze": { meaning: "산들바람, 미풍; 가볍게 지나가다", pos: "n./v.", phonetic: "/briːz/", example: "A cool refreshing morning breeze." },
  "brick": { meaning: "벽돌, 블록", pos: "n.", phonetic: "/brɪk/", example: "Build a sturdy house with red bricks." },
  "bride": { meaning: "신부, 새색시", pos: "n.", phonetic: "/braɪd/", example: "The smiling bride in a white wedding gown." },
  "bridegroom": { meaning: "신랑, 새신랑", pos: "n.", phonetic: "/ˈbraɪdɡruːm/", example: "The handsome bridegroom smiled warmly." },
  "bridge": { meaning: "다리, 교량; 다리를 놓다", pos: "n./v.", phonetic: "/brɪdʒ/", example: "Cross the bridge over the river." },
  "brie": { meaning: "브리 치즈", pos: "n.", phonetic: "/briː/", example: "Spread creamy brie cheese on crackers." },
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
  "broccoli": { meaning: "브로콜리", pos: "n.", phonetic: "/ˈbrɑːkəli/", example: "Steam fresh broccoli for a healthy side." },
  "brochure": { meaning: "안내서, 브로슈어, 팜플렛", pos: "n.", phonetic: "/broʊˈʃʊr/", example: "Read the school admission brochure." },
  "bronze": { meaning: "청동, 놋쇠; 청동의", pos: "n./a.", phonetic: "/brɑːnz/", example: "Win an Olympic bronze medal." },
  "brook": { meaning: "개울, 시내; 참다", pos: "n./v.", phonetic: "/brʊk/", example: "Clear water flows in the mountain brook." },
  "broom": { meaning: "빗자루, 비", pos: "n.", phonetic: "/bruːm/", example: "Sweep the classroom floor with a broom." },
  "brother": { meaning: "형제, 형, 남동생, 오빠", pos: "n.", phonetic: "/ˈbrʌðər/", example: "My older brother plays guitar well." },
  "brown": { meaning: "갈색의, 갈색", pos: "a./n.", phonetic: "/braʊn/", example: "A little brown puppy." },
  "bruise": { meaning: "멍; 멍들게 하다", pos: "n./v.", phonetic: "/bruːz/", example: "Ice relieves swelling on a bruise." },
  "brunch": { meaning: "브런치, 아점", pos: "n.", phonetic: "/brʌntʃ/", example: "Meet friends for Sunday brunch at a rooftop cafe." },
  "brush": { meaning: "솔질하다, 닦다; 솔, 붓", pos: "v./n.", phonetic: "/brʌʃ/", example: "Brush your teeth after meals." },
  "bubble": { meaning: "거품, 방울; 거품이 일다", pos: "n./v.", phonetic: "/ˈbʌbl/", example: "Blow soap bubbles in the sunshine." },
  "bubble tea": { meaning: "버블티", pos: "n.", phonetic: "/ˈbʌbl tiː/", example: "Order brown sugar bubble tea with extra boba." },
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
  "bus fare": { meaning: "버스 요금", pos: "n.", phonetic: "/ˈbʌs fer/", example: "Tap your transit card to pay the bus fare." },
  "bus stop": { meaning: "버스 정류장", pos: "n.", phonetic: "/ˈbʌs stɑːp/", example: "Wait for the express bus at this bus stop." },
  "bus terminal": { meaning: "버스터미널", pos: "n.", phonetic: "/ˈbʌs ˈtɜːrmɪnl/", example: "Board long-distance buses at the central bus terminal." },
  "bush": { meaning: "덤불, 관목", pos: "n.", phonetic: "/bʊʃ/", example: "Rose bushes grow in the school garden." },
  "business": { meaning: "사업, 업무, 비즈니스", pos: "n.", phonetic: "/ˈbɪznəs/", example: "Learn global business communication." },
  "businessman": { meaning: "사업가, 기업인", pos: "n.", phonetic: "/ˈbɪznəsmæn/", example: "The innovative tech businessman." },
  "busy": { meaning: "바쁜, 통화 중인", pos: "a.", phonetic: "/ˈbɪzi/", example: "Students are busy preparing for exams." },
  "butcher": { meaning: "정육점 주인, 정육점", pos: "n.", phonetic: "/ˈbʊtʃər/", example: "Buy fresh cuts at the local butcher." },
  "butter": { meaning: "버터", pos: "n.", phonetic: "/ˈbʌtər/", example: "Spread fresh butter on toast." },
  "butter knife": { meaning: "버터 나이프", pos: "n.", phonetic: "/ˈbʌtər naɪf/", example: "Use the small butter knife on bread." },
  "butterfly": { meaning: "나비, 접영", pos: "n.", phonetic: "/ˈbʌtərflaɪ/", example: "Colorful butterflies flutter among flowers." },
  "buttermilk": { meaning: "버터밀크", pos: "n.", phonetic: "/ˈbʌtərmɪlk/", example: "Make extra fluffy pancakes using fresh buttermilk." },
  "buttery beef": { meaning: "buttery beef 요리", pos: "n.", phonetic: "/buttery beef/", example: "Order delicious buttery beef at the restaurant." },
  "buttery bread": { meaning: "buttery bread 요리", pos: "n.", phonetic: "/buttery bread/", example: "Order delicious buttery bread at the restaurant." },
  "buttery burger": { meaning: "buttery burger 요리", pos: "n.", phonetic: "/buttery burger/", example: "Order delicious buttery burger at the restaurant." },
  "buttery chicken": { meaning: "buttery chicken 요리", pos: "n.", phonetic: "/buttery chicken/", example: "Order delicious buttery chicken at the restaurant." },
  "buttery crepe": { meaning: "buttery crepe 요리", pos: "n.", phonetic: "/buttery crepe/", example: "Order delicious buttery crepe at the restaurant." },
  "buttery curry": { meaning: "buttery curry 요리", pos: "n.", phonetic: "/buttery curry/", example: "Order delicious buttery curry at the restaurant." },
  "buttery noodle": { meaning: "buttery noodle 요리", pos: "n.", phonetic: "/buttery noodle/", example: "Order delicious buttery noodle at the restaurant." },
  "buttery pasta": { meaning: "buttery pasta 요리", pos: "n.", phonetic: "/buttery pasta/", example: "Order delicious buttery pasta at the restaurant." },
  "buttery pizza": { meaning: "buttery pizza 요리", pos: "n.", phonetic: "/buttery pizza/", example: "Order delicious buttery pizza at the restaurant." },
  "buttery pork": { meaning: "buttery pork 요리", pos: "n.", phonetic: "/buttery pork/", example: "Order delicious buttery pork at the restaurant." },
  "buttery rice": { meaning: "buttery rice 요리", pos: "n.", phonetic: "/buttery rice/", example: "Order delicious buttery rice at the restaurant." },
  "buttery salad": { meaning: "buttery salad 요리", pos: "n.", phonetic: "/buttery salad/", example: "Order delicious buttery salad at the restaurant." },
  "buttery salmon": { meaning: "buttery salmon 요리", pos: "n.", phonetic: "/buttery salmon/", example: "Order delicious buttery salmon at the restaurant." },
  "buttery sandwich": { meaning: "buttery sandwich 요리", pos: "n.", phonetic: "/buttery sandwich/", example: "Order delicious buttery sandwich at the restaurant." },
  "buttery shrimp": { meaning: "buttery shrimp 요리", pos: "n.", phonetic: "/buttery shrimp/", example: "Order delicious buttery shrimp at the restaurant." },
  "buttery soup": { meaning: "buttery soup 요리", pos: "n.", phonetic: "/buttery soup/", example: "Order delicious buttery soup at the restaurant." },
  "buttery taco": { meaning: "buttery taco 요리", pos: "n.", phonetic: "/buttery taco/", example: "Order delicious buttery taco at the restaurant." },
  "buttery tofu": { meaning: "buttery tofu 요리", pos: "n.", phonetic: "/buttery tofu/", example: "Order delicious buttery tofu at the restaurant." },
  "buttery veggie": { meaning: "buttery veggie 요리", pos: "n.", phonetic: "/buttery veggie/", example: "Order delicious buttery veggie at the restaurant." },
  "buttery waffle": { meaning: "buttery waffle 요리", pos: "n.", phonetic: "/buttery waffle/", example: "Order delicious buttery waffle at the restaurant." },
  "button": { meaning: "단추, 버튼", pos: "n.", phonetic: "/ˈbʌtn/", example: "Click the submit button." },
  "buyer": { meaning: "구매자, 바이어", pos: "n.", phonetic: "/ˈbaɪər/", example: "Smart buyers compare prices before buying." },
  "buzz": { meaning: "붕붕거리다, 웅성거리다; 버저음", pos: "v./n.", phonetic: "/bʌz/", example: "Bees buzz around fragrant flowers." },
  "bye": { meaning: "잘 가, 안녕", pos: "interj.", phonetic: "/baɪ/", example: "Say bye to your friends after class." },
  "cabin": { meaning: "오두막, 선실, 기내", pos: "n.", phonetic: "/ˈkæbɪn/", example: "Stay in a cozy wooden cabin." },
  "cabin crew": { meaning: "객실 승무원", pos: "n.", phonetic: "/ˈkæbɪn kruː/", example: "Follow safety instructions from the cabin crew." },
  "cabinet": { meaning: "수납장, 내각", pos: "n.", phonetic: "/ˈkæbɪnət/", example: "Store workbooks neatly in the cabinet." },
  "cable": { meaning: "케이블, 밧줄, 전선", pos: "n.", phonetic: "/ˈkeɪbl/", example: "Connect the monitor with an HDMI cable." },
  "cable car": { meaning: "케이블카, 전차", pos: "n.", phonetic: "/ˈkeɪbl kɑːr/", example: "Ride the cable car to the mountain peak." },
  "cactus": { meaning: "선인장", pos: "n.", phonetic: "/ˈkæktəs/", example: "Cacti thrive in dry deserts." },
  "cafe": { meaning: "카페, 찻집", pos: "n.", phonetic: "/kæˈfeɪ/", example: "Study quietly in the campus cafe." },
  "cafe latte": { meaning: "카페 라테", pos: "n.", phonetic: "/ˌkæfeɪ ˈlɑːteɪ/", example: "Order a hot cafe latte with vanilla syrup." },
  "cafeteria": { meaning: "구내식당, 카페테리아", pos: "n.", phonetic: "/ˌkæfəˈtɪriə/", example: "Eat lunch in the school cafeteria." },
  "cage": { meaning: "새장, 우리; 가두다", pos: "n./v.", phonetic: "/keɪdʒ/", example: "Birds belong in the sky, not in cages." },
  "cake": { meaning: "케이크", pos: "n.", phonetic: "/keɪk/", example: "A delicious strawberry birthday cake." },
  "calamari": { meaning: "오징어 튀김", pos: "n.", phonetic: "/ˌkæləˈmɑːri/", example: "Dip fried calamari in tart garlic sauce." },
  "calamity": { meaning: "재앙, 참사", pos: "n.", phonetic: "/kəˈlæməti/", example: "Aid victims of natural calamities." },
  "calcium": { meaning: "칼슘", pos: "n.", phonetic: "/ˈkælsiəm/", example: "Milk provides rich calcium for bones." },
  "calculate": { meaning: "계산하다, 산출하다", pos: "v.", phonetic: "/ˈkælkjuleɪt/", example: "Calculate your average test scores." },
  "calculation": { meaning: "계산, 산정", pos: "n.", phonetic: "/ˌkælkjuˈleɪʃn/", example: "Double-check math calculations." },
  "calculator": { meaning: "계산기", pos: "n.", phonetic: "/ˈkælkjuleɪtər/", example: "Use a scientific graph calculator." },
  "calendar": { meaning: "달력, 일정표", pos: "n.", phonetic: "/ˈkælɪndər/", example: "Mark important exam dates on the calendar." },
  "calf": { meaning: "송아지, 종아리", pos: "n.", phonetic: "/kæf/", example: "A young calf following its mother." },
  "call": { meaning: "부르다, 전화하다; 부름, 통화", pos: "v./n.", phonetic: "/kɔːl/", example: "Call me whenever you need help." },
  "call taxi": { meaning: "호출 택시, 콜택시", pos: "n.", phonetic: "/ˈkɔːl ˈtæksi/", example: "Use a smartphone app to request a call taxi." },
  "calligraphy": { meaning: "서예, 캘리그라피", pos: "n.", phonetic: "/kəˈlɪɡrəfi/", example: "Practice beautiful Hangul calligraphy." },
  "calm": { meaning: "차분한, 고요한; 진정시키다", pos: "a./v.", phonetic: "/kɑːm/", example: "Stay calm during examination times." },
  "calmness": { meaning: "평온, 침착", pos: "n.", phonetic: "/ˈkɑːmnəs/", example: "Maintain mental calmness under stress." },
  "calorie": { meaning: "칼로리, 열량", pos: "n.", phonetic: "/ˈkæləri/", example: "Balance daily calorie intake." },
  "camcorder": { meaning: "캠코더, 비디오카메라", pos: "n.", phonetic: "/ˈkæmkɔːrdər/", example: "Film family vacation moments on a camcorder." },
  "camel": { meaning: "낙타", pos: "n.", phonetic: "/ˈkæml/", example: "Camels travel across hot sand dunes." },
  "camera": { meaning: "카메라, 사진기", pos: "n.", phonetic: "/ˈkæmrə/", example: "Take family pictures with a camera." },
  "camera strap": { meaning: "카메라 끈, 스트랩", pos: "n.", phonetic: "/ˈkæmrə stræp/", example: "Secure your camera around your neck with a strap." },
  "camp": { meaning: "야영하다, 캠핑하다; 야영지", pos: "v./n.", phonetic: "/kæmp/", example: "Camp in the mountains this weekend." },
  "campaign": { meaning: "캠페인, 운동; 캠페인을 벌이다", pos: "n./v.", phonetic: "/kæmˈpeɪn/", example: "Launch a clean energy campaign." },
  "camper": { meaning: "캠핑객, 야영객", pos: "n.", phonetic: "/ˈkæmpər/", example: "Campers pitched tents near the lake." },
  "campfire": { meaning: "모닥불, 캠프파이어", pos: "n.", phonetic: "/ˈkæmpfaɪər/", example: "Sing cheerful songs around the campfire." },
  "camping ground": { meaning: "야영장, 캠핑장", pos: "n.", phonetic: "/ˈkæmpɪŋ ɡraʊnd/", example: "Set up our tent at the riverside camping ground." },
  "camping site": { meaning: "캠핑 구역, 텐트 자리", pos: "n.", phonetic: "/ˈkæmpɪŋ saɪt/", example: "Reserve a shaded camping site with fire pit." },
  "campus": { meaning: "캠퍼스, 교정", pos: "n.", phonetic: "/ˈkæmpəs/", example: "Stroll across the green university campus." },
  "can opener": { meaning: "캔 따개, 깡통따개", pos: "n.", phonetic: "/ˈkæn ˈoʊpnər/", example: "Use a sharp can opener to open tuna cans." },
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
  "cappuccino": { meaning: "카푸치노", pos: "n.", phonetic: "/ˌkæpəˈtʃiːnoʊ/", example: "Sprinkle cinnamon powder over hot cappuccino." },
  "capsule": { meaning: "캡슐, 알약", pos: "n.", phonetic: "/ˈkæpsl/", example: "Swallow a vitamin capsule with water." },
  "captain": { meaning: "선장, 주장, 기장", pos: "n.", phonetic: "/ˈkæptɪn/", example: "The team captain led with enthusiasm." },
  "caption": { meaning: "자막, 설명문, 표제", pos: "n.", phonetic: "/ˈkæpʃn/", example: "Read English subtitles and captions." },
  "captivate": { meaning: "사로잡다, 매혹하다", pos: "v.", phonetic: "/ˈkæptɪveɪt/", example: "The story captivated every student." },
  "captive": { meaning: "포로; 사로잡힌", pos: "n./a.", phonetic: "/ˈkæptɪv/", example: "Rescue captives safely." },
  "capture": { meaning: "포획하다, 포착하다; 포획", pos: "v./n.", phonetic: "/ˈkæptʃər/", example: "Capture beautiful moments on camera." },
  "car": { meaning: "자동차, 승용차", pos: "n.", phonetic: "/kɑːr/", example: "Electric cars produce zero emissions." },
  "car rental": { meaning: "렌터카, 차량 대여", pos: "n.", phonetic: "/ˈkɑːr ˈrentl/", example: "Pick up your reserved SUV at the car rental counter." },
  "carbon": { meaning: "탄소", pos: "n.", phonetic: "/ˈkɑːrbən/", example: "Reduce your ecological carbon footprint." },
  "card": { meaning: "카드, 명함, 엽서", pos: "n.", phonetic: "/kɑːrd/", example: "Send a thank-you card to your teacher." },
  "cardboard": { meaning: "판지, 골판지", pos: "n.", phonetic: "/ˈkɑːrdbɔːrd/", example: "Recycle brown cardboard boxes." },
  "cardiac": { meaning: "심장의", pos: "a.", phonetic: "/ˈkɑːrdiæk/", example: "Aerobic workouts promote cardiac health." },
  "cardigan": { meaning: "가디건", pos: "n.", phonetic: "/ˈkɑːrdɪɡən/", example: "Throw on a warm knit cardigan in chilly evenings." },
  "care": { meaning: "돌보다, 신경 쓰다; 보살핌", pos: "v./n.", phonetic: "/ker/", example: "Take care of your health." },
  "care package": { meaning: "구호물품 상자, 선물 소포", pos: "n.", phonetic: "/ˈker ˈpækɪdʒ/", example: "Send a care package filled with homemade snacks." },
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
  "carry-on bag": { meaning: "기내용 가방", pos: "n.", phonetic: "/ˈkæri ɑːn bæɡ/", example: "Fit your carry-on bag into the overhead bin." },
  "cart": { meaning: "수레, 쇼핑 카트; 나르다", pos: "n./v.", phonetic: "/kɑːrt/", example: "Push the grocery cart down the aisle." },
  "carton": { meaning: "종이 상자, 곽", pos: "n.", phonetic: "/ˈkɑːrtn/", example: "A carton of fresh milk." },
  "cartoon": { meaning: "만화, 만화영화", pos: "n.", phonetic: "/kɑːrˈtuːn/", example: "Draw funny cartoons in your sketchbook." },
  "carve": { meaning: "조각하다, 새기다, 썰다", pos: "v.", phonetic: "/kɑːrv/", example: "Carve a wooden statue." },
  "cascade": { meaning: "작은 폭포; 폭포처럼 흐르다", pos: "n./v.", phonetic: "/kæˈskeɪd/", example: "Water cascades down the rocky cliff." },
  "cash": { meaning: "현금; 현금화하다", pos: "n./v.", phonetic: "/kæʃ/", example: "Carry a small amount of emergency cash." },
  "cash register": { meaning: "계산대, 금전등록기", pos: "n.", phonetic: "/ˈkæʃ ˈredʒɪstər/", example: "Pay at the cash register near the exit." },
  "cashier": { meaning: "계산원", pos: "n.", phonetic: "/kæˈʃɪr/", example: "Pay the friendly store cashier." },
  "casino": { meaning: "카지노, 도박장", pos: "n.", phonetic: "/kəˈsiːnoʊ/", example: "Tourism casino resorts." },
  "casserole": { meaning: "캐서롤 요리, 오븐 냄비 요리", pos: "n.", phonetic: "/ˈkæsəroʊl/", example: "Bake a cheesy potato casserole for dinner." },
  "cast": { meaning: "던지다, 배역을 맡기다; 깁스", pos: "v./n.", phonetic: "/kæst/", example: "Cast a vote in school elections." },
  "castle": { meaning: "성, 성곽", pos: "n.", phonetic: "/ˈkæsl/", example: "Visit the historic medieval castle." },
  "casual": { meaning: "격식 없는, 평상시의, 우연한", pos: "a.", phonetic: "/ˈkæʒuəl/", example: "Wear comfortable casual clothes." },
  "casual dining": { meaning: "캐주얼 레스토랑, 편안한 식사", pos: "n.", phonetic: "/ˈkæʒuəl ˈdaɪnɪŋ/", example: "Choose casual dining for a relaxed family dinner." },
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
  "cellphone case": { meaning: "휴대폰 케이스", pos: "n.", phonetic: "/ˈselfoʊn keɪs/", example: "Buy a shockproof silicone cellphone case." },
  "cellphone charger": { meaning: "휴대폰 충전기", pos: "n.", phonetic: "/ˈselfoʊn ˈtʃɑːrdʒər/", example: "Do not forget to pack your cellphone charger." },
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
  "chamomile tea": { meaning: "카모마일 차", pos: "n.", phonetic: "/ˈkæməmaɪl tiː/", example: "Drink calming chamomile tea before bedtime." },
  "champion": { meaning: "챔피언, 우승자, 옹호자", pos: "n.", phonetic: "/ˈtʃæmpiən/", example: "The national spelling bee champion." },
  "championship": { meaning: "선수권 대회, 우승", pos: "n.", phonetic: "/ˈtʃæmpiənʃɪp/", example: "Win the high school soccer championship." },
  "chance": { meaning: "기회, 가능성, 우연; 우연한", pos: "n./a.", phonetic: "/tʃæns/", example: "Take a positive chance to learn." },
  "chancellor": { meaning: "총장, 수상", pos: "n.", phonetic: "/ˈtʃænsələr/", example: "The university chancellor gave a welcome speech." },
  "change room": { meaning: "탈의실, 피팅룸", pos: "n.", phonetic: "/ˈtʃeɪndʒ ruːm/", example: "Try on the swimsuit in the change room." },
  "channel": { meaning: "채널, 수로, 경로", pos: "n.", phonetic: "/ˈtʃænl/", example: "Subscribe to educational English channels." },
  "chaos": { meaning: "혼돈, 혼란", pos: "n.", phonetic: "/ˈkeɪɑːs/", example: "Order emerges out of chaos." },
  "chapel": { meaning: "예배당, 소성당", pos: "n.", phonetic: "/ˈtʃæpl/", example: "The quiet stone chapel on the hill." },
  "chapstick": { meaning: "립밤, 입술보호제", pos: "n.", phonetic: "/ˈtʃæpstɪk/", example: "Apply chapstick to prevent chapped dry lips." },
  "chapter": { meaning: "장(책의), 챕터, 시기", pos: "n.", phonetic: "/ˈtʃæptər/", example: "Read Chapter 3 of the textbook." },
  "character": { meaning: "성격, 인물, 문자", pos: "n.", phonetic: "/ˈkærəktər/", example: "Building strong moral character." },
  "characteristic": { meaning: "특징, 특성; 특유의", pos: "n./a.", phonetic: "/ˌkærəktəˈrɪstɪk/", example: "A defining characteristic of success." },
  "characterize": { meaning: "특징짓다, 묘사하다", pos: "v.", phonetic: "/ˈkærəktəraɪz/", example: "His style is characterized by clarity." },
  "charcoal": { meaning: "숯, 목탄", pos: "n.", phonetic: "/ˈtʃɑːrkoʊl/", example: "Draw sketches with black charcoal." },
  "charge": { meaning: "요금, 충전, 책임; 청구하다, 돌격하다", pos: "n./v.", phonetic: "/tʃɑːrdʒ/", example: "Charge your tablet battery fully." },
  "charger cable": { meaning: "충전 케이블", pos: "n.", phonetic: "/ˈtʃɑːrdʒər ˈkeɪbl/", example: "Bring a USB-C charger cable for your phone." },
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
  "check-in counter": { meaning: "체크인 카운터, 탑승수속대", pos: "n.", phonetic: "/ˈtʃek ɪn ˈkaʊntər/", example: "Check your heavy luggage at the check-in counter." },
  "check-out time": { meaning: "퇴실 시간, 체크아웃 시간", pos: "n.", phonetic: "/ˈtʃek aʊt taɪm/", example: "Hotel check-out time is eleven in the morning." },
  "cheek": { meaning: "뺨, 볼", pos: "n.", phonetic: "/tʃiːk/", example: "Rosy cheeks in cold winter air." },
  "cheer": { meaning: "응원하다, 환호하다; 환호", pos: "v./n.", phonetic: "/tʃɪr/", example: "Cheer loudly for your school team." },
  "cheerful": { meaning: "쾌활한, 명랑한", pos: "a.", phonetic: "/ˈtʃɪrfl/", example: "A cheerful and friendly greeting." },
  "cheese": { meaning: "치즈", pos: "n.", phonetic: "/tʃiːz/", example: "Put melted cheese on the pizza." },
  "cheesecake": { meaning: "치즈케이크", pos: "n.", phonetic: "/ˈtʃiːzkeɪk/", example: "Order a slice of New York style cheesecake." },
  "chef": { meaning: "요리사, 주방장", pos: "n.", phonetic: "/ʃef/", example: "The executive chef prepares gourmet meals." },
  "chef's special": { meaning: "주방장 특선 요리", pos: "n.", phonetic: "/ˈʃefs ˈspeʃl/", example: "Try today's chef's special grilled salmon." },
  "chemical": { meaning: "화학의; 화학물질", pos: "a./n.", phonetic: "/ˈkemɪkl/", example: "Chemical reactions produce new compounds." },
  "chemist": { meaning: "화학자, 약사", pos: "n.", phonetic: "/ˈkemɪst/", example: "The research chemist discovered a new element." },
  "chemistry": { meaning: "화학, 교감", pos: "n.", phonetic: "/ˈkemɪstri/", example: "Learn the periodic table in chemistry." },
  "cherish": { meaning: "소중히 여기다, 아끼다", pos: "v.", phonetic: "/ˈtʃerɪʃ/", example: "Cherish every learning opportunity." },
  "cherry": { meaning: "체리, 벚나무", pos: "n.", phonetic: "/ˈtʃeri/", example: "Sweet red cherries on the cake." },
  "cherry tomato": { meaning: "방울토마토", pos: "n.", phonetic: "/ˈtʃeri təˈmeɪtoʊ/", example: "Toss sweet cherry tomatoes into the garden salad." },
  "chess": { meaning: "체스", pos: "n.", phonetic: "/tʃes/", example: "Play strategic chess against AI." },
  "chest": { meaning: "가슴, 흉부, 큰 상자", pos: "n.", phonetic: "/tʃest/", example: "Take a deep breath and expand your chest." },
  "chew": { meaning: "씹다, 숙고하다", pos: "v.", phonetic: "/tʃuː/", example: "Chew food thoroughly before swallowing." },
  "chia seeds": { meaning: "치아시드", pos: "n.", phonetic: "/ˈtʃiːə siːdz/", example: "Add nutrient-rich chia seeds to your morning smoothie." },
  "chicken": { meaning: "닭, 닭고기, 겁쟁이", pos: "n.", phonetic: "/ˈtʃɪkɪn/", example: "Crispy fried chicken." },
  "chicken breast": { meaning: "닭가슴살", pos: "n.", phonetic: "/ˈtʃɪkɪn brest/", example: "Grill tender chicken breast for protein." },
  "chicken nuggets": { meaning: "치킨 너겟", pos: "n.", phonetic: "/ˈtʃɪkɪn ˈnʌɡɪts/", example: "Kids love crispy chicken nuggets with honey mustard." },
  "chicken wings": { meaning: "닭날개 구이/튀김", pos: "n.", phonetic: "/ˈtʃɪkɪn wɪŋz/", example: "Share spicy barbecue chicken wings during the game." },
  "chief": { meaning: "주요한, 최고의; 우두머리", pos: "a./n.", phonetic: "/tʃiːf/", example: "The chief objective is fluency." },
  "chiffon cake": { meaning: "쉬폰 케이크", pos: "n.", phonetic: "/ʃɪˈfɑːn keɪk/", example: "Enjoy light and airy earl grey chiffon cake." },
  "child": { meaning: "아이, 어린이", pos: "n.", phonetic: "/tʃaɪld/", example: "Every child deserves love and education." },
  "childhood": { meaning: "어린 시절, 유년기", pos: "n.", phonetic: "/ˈtʃaɪldhʊd/", example: "Happy memories of childhood." },
  "chili powder": { meaning: "고춧가루, 칠리 파우더", pos: "n.", phonetic: "/ˈtʃɪli ˈpaʊdər/", example: "Season spicy tacos with red chili powder." },
  "chilled": { meaning: "차갑게 식힌, 냉장된", pos: "a.", phonetic: "/tʃɪld/", example: "Serve chilled sparkling water with lemon." },
  "chilled beef": { meaning: "chilled beef 요리", pos: "n.", phonetic: "/chilled beef/", example: "Order delicious chilled beef at the restaurant." },
  "chilled bread": { meaning: "chilled bread 요리", pos: "n.", phonetic: "/chilled bread/", example: "Order delicious chilled bread at the restaurant." },
  "chilled burger": { meaning: "chilled burger 요리", pos: "n.", phonetic: "/chilled burger/", example: "Order delicious chilled burger at the restaurant." },
  "chilled chicken": { meaning: "chilled chicken 요리", pos: "n.", phonetic: "/chilled chicken/", example: "Order delicious chilled chicken at the restaurant." },
  "chilled crepe": { meaning: "chilled crepe 요리", pos: "n.", phonetic: "/chilled crepe/", example: "Order delicious chilled crepe at the restaurant." },
  "chilled curry": { meaning: "chilled curry 요리", pos: "n.", phonetic: "/chilled curry/", example: "Order delicious chilled curry at the restaurant." },
  "chilled noodle": { meaning: "chilled noodle 요리", pos: "n.", phonetic: "/chilled noodle/", example: "Order delicious chilled noodle at the restaurant." },
  "chilled pasta": { meaning: "chilled pasta 요리", pos: "n.", phonetic: "/chilled pasta/", example: "Order delicious chilled pasta at the restaurant." },
  "chilled pizza": { meaning: "chilled pizza 요리", pos: "n.", phonetic: "/chilled pizza/", example: "Order delicious chilled pizza at the restaurant." },
  "chilled pork": { meaning: "chilled pork 요리", pos: "n.", phonetic: "/chilled pork/", example: "Order delicious chilled pork at the restaurant." },
  "chilled rice": { meaning: "chilled rice 요리", pos: "n.", phonetic: "/chilled rice/", example: "Order delicious chilled rice at the restaurant." },
  "chilled salad": { meaning: "chilled salad 요리", pos: "n.", phonetic: "/chilled salad/", example: "Order delicious chilled salad at the restaurant." },
  "chilled salmon": { meaning: "chilled salmon 요리", pos: "n.", phonetic: "/chilled salmon/", example: "Order delicious chilled salmon at the restaurant." },
  "chilled sandwich": { meaning: "chilled sandwich 요리", pos: "n.", phonetic: "/chilled sandwich/", example: "Order delicious chilled sandwich at the restaurant." },
  "chilled shrimp": { meaning: "chilled shrimp 요리", pos: "n.", phonetic: "/chilled shrimp/", example: "Order delicious chilled shrimp at the restaurant." },
  "chilled soup": { meaning: "chilled soup 요리", pos: "n.", phonetic: "/chilled soup/", example: "Order delicious chilled soup at the restaurant." },
  "chilled taco": { meaning: "chilled taco 요리", pos: "n.", phonetic: "/chilled taco/", example: "Order delicious chilled taco at the restaurant." },
  "chilled tofu": { meaning: "chilled tofu 요리", pos: "n.", phonetic: "/chilled tofu/", example: "Order delicious chilled tofu at the restaurant." },
  "chilled veggie": { meaning: "chilled veggie 요리", pos: "n.", phonetic: "/chilled veggie/", example: "Order delicious chilled veggie at the restaurant." },
  "chilled waffle": { meaning: "chilled waffle 요리", pos: "n.", phonetic: "/chilled waffle/", example: "Order delicious chilled waffle at the restaurant." },
  "chilly": { meaning: "쌀쌀한, 냉담한", pos: "a.", phonetic: "/ˈtʃɪli/", example: "Wear a jacket in chilly autumn weather." },
  "chimney": { meaning: "굴뚝", pos: "n.", phonetic: "/ˈtʃɪmni/", example: "Smoke rises from the fireplace chimney." },
  "chin": { meaning: "턱", pos: "n.", phonetic: "/tʃɪn/", example: "Rest your chin thoughtfully on your hand." },
  "chinese cabbage": { meaning: "배추", pos: "n.", phonetic: "/ˌtʃaɪˈniːz ˈkæbɪdʒ/", example: "Pickle fresh chinese cabbage to make kimchi." },
  "chip": { meaning: "조각, 반도체 칩; 이가 빠지다", pos: "n./v.", phonetic: "/tʃɪp/", example: "Silicon microchips power modern computers." },
  "chirp": { meaning: "짹짹 울다; 짹짹거림", pos: "v./n.", phonetic: "/tʃɜːrp/", example: "Birds chirp cheerfully at sunrise." },
  "chivalry": { meaning: "기사도, 예의바름", pos: "n.", phonetic: "/ˈʃɪvəlri/", example: "Uphold ideals of honor and chivalry." },
  "chlorine": { meaning: "염소 (화학원소)", pos: "n.", phonetic: "/ˈklɔːriːn/", example: "Chlorine disinfects swimming pool water." },
  "chocolate": { meaning: "초콜릿", pos: "n.", phonetic: "/ˈtʃɔːklət/", example: "Dark chocolate is delicious." },
  "chocolate chips": { meaning: "초콜릿 칩", pos: "n.", phonetic: "/ˈtʃɑːklət tʃɪps/", example: "Mix chocolate chips into cookie dough." },
  "choice": { meaning: "선택, 선택권; 정선의", pos: "n./a.", phonetic: "/tʃɔɪs/", example: "Make a wise choice for your future." },
  "choir": { meaning: "합창단, 성가대", pos: "n.", phonetic: "/ˈkwaɪər/", example: "Sing in the school youth choir." },
  "choke": { meaning: "숨이 막히다, 질식시키다", pos: "v.", phonetic: "/tʃoʊk/", example: "Chew carefully so you don't choke." },
  "cholesterol": { meaning: "콜레스테롤", pos: "n.", phonetic: "/kəˈlestərɔːl/", example: "Exercise lowers harmful blood cholesterol." },
  "choose": { meaning: "고르다, 선택하다", pos: "v.", phonetic: "/tʃuːz/", example: "Choose the best English definition." },
  "chop": { meaning: "썰다, 자르다; 뼛조각 고기", pos: "v./n.", phonetic: "/tʃɑːp/", example: "Chop fresh vegetables for salad." },
  "chopsticks": { meaning: "젓가락", pos: "n.", phonetic: "/ˈtʃɑːpstɪks/", example: "Eat ramen easily with wooden chopsticks." },
  "chord": { meaning: "화음, 코드", pos: "n.", phonetic: "/kɔːrd/", example: "Play a major chord on the acoustic guitar." },
  "chore": { meaning: "허드렛일, 가사, 집안일", pos: "n.", phonetic: "/tʃɔːr/", example: "Help parents with daily household chores." },
  "chorus": { meaning: "합창, 후렴구; 합창하다", pos: "n./v.", phonetic: "/ˈkɔːrəs/", example: "Sing the catchy chorus of the song." },
  "chronic": { meaning: "만성적인, 장기적인", pos: "a.", phonetic: "/ˈkrɑːnɪk/", example: "Treat chronic fatigue with sound sleep." },
  "chronicle": { meaning: "연대기, 기록; 기록하다", pos: "n./v.", phonetic: "/ˈkrɑːnɪkl/", example: "Chronicles of Korean history." },
  "chronological": { meaning: "연대순의, 시간 순서의", pos: "a.", phonetic: "/ˌkrɑːnəˈlɑːdʒɪkl/", example: "Arrange historical events in chronological order." },
  "church": { meaning: "교회, 성당", pos: "n.", phonetic: "/tʃɜːrtʃ/", example: "The historic stone church." },
  "churro": { meaning: "추로스", pos: "n.", phonetic: "/ˈtʃʊroʊ/", example: "Dip hot crispy churros in melted chocolate." },
  "cider": { meaning: "사과주스, 사과 발효주", pos: "n.", phonetic: "/ˈsaɪdər/", example: "Drink cold sparkling apple cider on picnic." },
  "cigar": { meaning: "시가, 여송연", pos: "n.", phonetic: "/sɪˈɡɑːr/", example: "Smoking cigars is harmful to lungs." },
  "cigarette": { meaning: "담배", pos: "n.", phonetic: "/ˈsɪɡəret/", example: "Avoid smoking cigarettes completely." },
  "cinema": { meaning: "영화관, 영화", pos: "n.", phonetic: "/ˈsɪnəmə/", example: "Watch a blockbuster movie at the cinema." },
  "cinnamon": { meaning: "계피, 시나몬", pos: "n.", phonetic: "/ˈsɪnəmən/", example: "Sprinkle aromatic cinnamon on warm toast." },
  "cinnamon roll": { meaning: "시나몬 롤", pos: "n.", phonetic: "/ˈsɪnəmən roʊl/", example: "Smell sweet glazed cinnamon rolls fresh from oven." },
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
  "city basket": { meaning: "city basket (일상·여행 표현)", pos: "n.", phonetic: "/city basket/", example: "Enjoy the wonderful city basket during your trip." },
  "city booth": { meaning: "city booth (일상·여행 표현)", pos: "n.", phonetic: "/city booth/", example: "Enjoy the wonderful city booth during your trip." },
  "city breeze": { meaning: "city breeze (일상·여행 표현)", pos: "n.", phonetic: "/city breeze/", example: "Enjoy the wonderful city breeze during your trip." },
  "city buffet": { meaning: "city buffet (일상·여행 표현)", pos: "n.", phonetic: "/city buffet/", example: "Enjoy the wonderful city buffet during your trip." },
  "city cafe": { meaning: "city cafe (일상·여행 표현)", pos: "n.", phonetic: "/city cafe/", example: "Enjoy the wonderful city cafe during your trip." },
  "city card": { meaning: "city card (일상·여행 표현)", pos: "n.", phonetic: "/city card/", example: "Enjoy the wonderful city card during your trip." },
  "city corner": { meaning: "city corner (일상·여행 표현)", pos: "n.", phonetic: "/city corner/", example: "Enjoy the wonderful city corner during your trip." },
  "city counter": { meaning: "city counter (일상·여행 표현)", pos: "n.", phonetic: "/city counter/", example: "Enjoy the wonderful city counter during your trip." },
  "city deck": { meaning: "city deck (일상·여행 표현)", pos: "n.", phonetic: "/city deck/", example: "Enjoy the wonderful city deck during your trip." },
  "city express": { meaning: "city express (일상·여행 표현)", pos: "n.", phonetic: "/city express/", example: "Enjoy the wonderful city express during your trip." },
  "city fare": { meaning: "city fare (일상·여행 표현)", pos: "n.", phonetic: "/city fare/", example: "Enjoy the wonderful city fare during your trip." },
  "city guide": { meaning: "city guide (일상·여행 표현)", pos: "n.", phonetic: "/city guide/", example: "Enjoy the wonderful city guide during your trip." },
  "city kiosk": { meaning: "city kiosk (일상·여행 표현)", pos: "n.", phonetic: "/city kiosk/", example: "Enjoy the wonderful city kiosk during your trip." },
  "city line": { meaning: "city line (일상·여행 표현)", pos: "n.", phonetic: "/city line/", example: "Enjoy the wonderful city line during your trip." },
  "city lounge": { meaning: "city lounge (일상·여행 표현)", pos: "n.", phonetic: "/city lounge/", example: "Enjoy the wonderful city lounge during your trip." },
  "city map": { meaning: "시내 지도", pos: "n.", phonetic: "/ˈsɪti mæp/", example: "Pick up a free tourist city map at information center." },
  "city market": { meaning: "city market (일상·여행 표현)", pos: "n.", phonetic: "/city market/", example: "Enjoy the wonderful city market during your trip." },
  "city pass": { meaning: "도시 관광 통합 패스", pos: "n.", phonetic: "/ˈsɪti pæs/", example: "Save money on museums using a 3-day city pass." },
  "city platter": { meaning: "city platter (일상·여행 표현)", pos: "n.", phonetic: "/city platter/", example: "Enjoy the wonderful city platter during your trip." },
  "city room": { meaning: "city room (일상·여행 표현)", pos: "n.", phonetic: "/city room/", example: "Enjoy the wonderful city room during your trip." },
  "city shuttle": { meaning: "city shuttle (일상·여행 표현)", pos: "n.", phonetic: "/city shuttle/", example: "Enjoy the wonderful city shuttle during your trip." },
  "city special": { meaning: "city special (일상·여행 표현)", pos: "n.", phonetic: "/city special/", example: "Enjoy the wonderful city special during your trip." },
  "city spot": { meaning: "city spot (일상·여행 표현)", pos: "n.", phonetic: "/city spot/", example: "Enjoy the wonderful city spot during your trip." },
  "city station": { meaning: "city station (일상·여행 표현)", pos: "n.", phonetic: "/city station/", example: "Enjoy the wonderful city station during your trip." },
  "city suite": { meaning: "city suite (일상·여행 표현)", pos: "n.", phonetic: "/city suite/", example: "Enjoy the wonderful city suite during your trip." },
  "city table": { meaning: "city table (일상·여행 표현)", pos: "n.", phonetic: "/city table/", example: "Enjoy the wonderful city table during your trip." },
  "city ticket": { meaning: "city ticket (일상·여행 표현)", pos: "n.", phonetic: "/city ticket/", example: "Enjoy the wonderful city ticket during your trip." },
  "city tour": { meaning: "시내 관광 투어", pos: "n.", phonetic: "/ˈsɪti tʊr/", example: "Take a double-decker bus for a guided city tour." },
  "city trail": { meaning: "city trail (일상·여행 표현)", pos: "n.", phonetic: "/city trail/", example: "Enjoy the wonderful city trail during your trip." },
  "city view": { meaning: "도시 전망, 시티 뷰", pos: "n.", phonetic: "/city view/", example: "Enjoy the wonderful city view during your trip." },
  "city walk": { meaning: "city walk (일상·여행 표현)", pos: "n.", phonetic: "/city walk/", example: "Enjoy the wonderful city walk during your trip." },
  "civic": { meaning: "시민의, 시의", pos: "a.", phonetic: "/ˈsɪvɪk/", example: "Civic participation in local communities." },
  "civil": { meaning: "시민의, 민간의, 정중한", pos: "a.", phonetic: "/ˈsɪvl/", example: "Protect fundamental civil rights." },
  "civilian": { meaning: "민간인; 민간의", pos: "n./a.", phonetic: "/səˈvɪliən/", example: "Protect innocent civilians during emergencies." },
  "civilization": { meaning: "문명, 개화", pos: "n.", phonetic: "/ˌsɪvələˈzeɪʃn/", example: "Ancient Mesopotamian civilization." },
  "civilize": { meaning: "문명화하다, 교화하다", pos: "v.", phonetic: "/ˈsɪvəlaɪz/", example: "Education civilizes human society." },
  "claim": { meaning: "주장하다, 청구하다; 주장", pos: "v./n.", phonetic: "/kleɪm/", example: "Support your claims with solid evidence." },
  "clam chowder": { meaning: "조개 크림수프, 클램 차우더", pos: "n.", phonetic: "/ˈklæm ˈtʃaʊdər/", example: "Eat warm Boston clam chowder in a sourdough bread bowl." },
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
  "cloakroom": { meaning: "물품보관소, 코트 보관소", pos: "n.", phonetic: "/ˈkloʊkruːm/", example: "Leave your heavy winter coats at the museum cloakroom." },
  "clock": { meaning: "시계, 벽시계", pos: "n.", phonetic: "/klɑːk/", example: "The clock strikes twelve." },
  "clone": { meaning: "복제하다; 복제 생물", pos: "v./n.", phonetic: "/kloʊn/", example: "Clone plants through stem cuttings." },
  "close": { meaning: "닫다; 가까운, 친밀한", pos: "v./a.", phonetic: "/kloʊz/", example: "Close the classroom window." },
  "closet": { meaning: "벽장, 옷장", pos: "n.", phonetic: "/ˈklɑːzɪt/", example: "Hang winter coats inside the closet." },
  "cloth": { meaning: "천, 직물, 걸레", pos: "n.", phonetic: "/klɔːθ/", example: "Wipe the study table with a damp cloth." },
  "clothes": { meaning: "옷, 의복", pos: "n.", phonetic: "/kloʊðz/", example: "Put on warm winter clothes." },
  "clothing": { meaning: "의류, 옷가지", pos: "n.", phonetic: "/ˈkloʊðɪŋ/", example: "Wear comfortable sportswear clothing." },
  "cloud": { meaning: "구름, 어둠", pos: "n.", phonetic: "/klaʊd/", example: "White clouds float across the blue sky." },
  "club sandwich": { meaning: "클럽 샌드위치", pos: "n.", phonetic: "/ˈklʌb ˈsænwɪtʃ/", example: "Order a toasted triple-decker turkey club sandwich." },
  "clue": { meaning: "단서, 실마리", pos: "n.", phonetic: "/kluː/", example: "Context provides helpful vocabulary clues." },
  "clump": { meaning: "무리, 덩어리; 쿵쾅거리며 걷다", pos: "n./v.", phonetic: "/klʌmp/", example: "A dense clump of bamboo trees." },
  "clumsy": { meaning: "서투른, 어설픈", pos: "a.", phonetic: "/ˈklʌmzi/", example: "Don't worry about clumsy first attempts." },
  "cluster": { meaning: "무리, 군집; 무리를 짓다", pos: "n./v.", phonetic: "/ˈklʌstər/", example: "A cluster of bright stars in the galaxy." },
  "clutch": { meaning: "꽉 쥐다; 클러치, 움켜쥠", pos: "v./n.", phonetic: "/klʌtʃ/", example: "Clutch the victory trophy proudly." },
  "clutch bag": { meaning: "클러치 백, 손가방", pos: "n.", phonetic: "/ˈklʌtʃ bæɡ/", example: "Carry a sparkly clutch bag to evening parties." },
  "coach": { meaning: "코치, 감독; 지도하다", pos: "n./v.", phonetic: "/koʊtʃ/", example: "The dedicated basketball coach." },
  "coal": { meaning: "석탄", pos: "n.", phonetic: "/koʊl/", example: "Transition from coal to renewable solar." },
  "coalition": { meaning: "연합, 연립 정부", pos: "n.", phonetic: "/ˌkoʊəˈlɪʃn/", example: "A broad coalition for educational reform." },
  "coarse": { meaning: "거친, 굵은, 음탕한", pos: "a.", phonetic: "/kɔːrs/", example: "Coarse sand on the beach." },
  "coast": { meaning: "해안, 연안; 관성으로 달리다", pos: "n./v.", phonetic: "/koʊst/", example: "Drive along the beautiful East Coast." },
  "coastal": { meaning: "해안의, 연안의", pos: "a.", phonetic: "/ˈkoʊstl/", example: "Protect delicate coastal ecosystems." },
  "coastline": { meaning: "해안선", pos: "n.", phonetic: "/ˈkoʊstlaɪn/", example: "Drive along the scenic rocky coastline highway." },
  "coat": { meaning: "외투, 코트, 털가죽", pos: "n.", phonetic: "/koʊt/", example: "Wear a thick warm coat in winter." },
  "coat hanger": { meaning: "옷걸이", pos: "n.", phonetic: "/ˈkoʊt ˈhæŋər/", example: "Hang suits neatly on wooden coat hangers." },
  "cocktail": { meaning: "칵테일, 혼합물", pos: "n.", phonetic: "/ˈkɑːkteɪl/", example: "A refreshing non-alcoholic fruit cocktail." },
  "cocktail dress": { meaning: "칵테일 드레스, 파티복", pos: "n.", phonetic: "/ˈkɑːkteɪl dres/", example: "Wear an elegant black cocktail dress to the banquet." },
  "cocktail lounge": { meaning: "칵테일 라운지 바", pos: "n.", phonetic: "/ˈkɑːkteɪl laʊndʒ/", example: "Sip drinks with live jazz at the cocktail lounge." },
  "cocoa": { meaning: "코코아, 카카오 가루", pos: "n.", phonetic: "/ˈkoʊkoʊ/", example: "Drink a mug of warm sweet cocoa." },
  "coconut": { meaning: "코코넛", pos: "n.", phonetic: "/ˈkoʊkənʌt/", example: "Fresh coconut water in tropical islands." },
  "coconut water": { meaning: "코코넛 워터", pos: "n.", phonetic: "/ˈkoʊkənʌt ˈwɔːtər/", example: "Hydrate after workouts with chilled coconut water." },
  "code": { meaning: "코드, 암호, 법전; 부호화하다", pos: "n./v.", phonetic: "/koʊd/", example: "Write clean and efficient computer code." },
  "coexist": { meaning: "공존하다", pos: "v.", phonetic: "/ˌkoʊɪɡˈzɪst/", example: "Humans and nature must coexist in peace." },
  "coexistence": { meaning: "공존", pos: "n.", phonetic: "/ˌkoʊɪɡˈzɪstəns/", example: "Promote peaceful cultural coexistence." },
  "coffee": { meaning: "커피", pos: "n.", phonetic: "/ˈkɔːfi/", example: "A warm cup of morning coffee." },
  "coffee basket": { meaning: "coffee basket (일상·여행 표현)", pos: "n.", phonetic: "/coffee basket/", example: "Enjoy the wonderful coffee basket during your trip." },
  "coffee bean": { meaning: "원두, 커피콩", pos: "n.", phonetic: "/ˈkɔːfi biːn/", example: "Grind freshly roasted Ethiopian coffee beans." },
  "coffee booth": { meaning: "coffee booth (일상·여행 표현)", pos: "n.", phonetic: "/coffee booth/", example: "Enjoy the wonderful coffee booth during your trip." },
  "coffee breeze": { meaning: "coffee breeze (일상·여행 표현)", pos: "n.", phonetic: "/coffee breeze/", example: "Enjoy the wonderful coffee breeze during your trip." },
  "coffee buffet": { meaning: "coffee buffet (일상·여행 표현)", pos: "n.", phonetic: "/coffee buffet/", example: "Enjoy the wonderful coffee buffet during your trip." },
  "coffee cafe": { meaning: "coffee cafe (일상·여행 표현)", pos: "n.", phonetic: "/coffee cafe/", example: "Enjoy the wonderful coffee cafe during your trip." },
  "coffee card": { meaning: "coffee card (일상·여행 표현)", pos: "n.", phonetic: "/coffee card/", example: "Enjoy the wonderful coffee card during your trip." },
  "coffee corner": { meaning: "coffee corner (일상·여행 표현)", pos: "n.", phonetic: "/coffee corner/", example: "Enjoy the wonderful coffee corner during your trip." },
  "coffee counter": { meaning: "coffee counter (일상·여행 표현)", pos: "n.", phonetic: "/coffee counter/", example: "Enjoy the wonderful coffee counter during your trip." },
  "coffee deck": { meaning: "coffee deck (일상·여행 표현)", pos: "n.", phonetic: "/coffee deck/", example: "Enjoy the wonderful coffee deck during your trip." },
  "coffee express": { meaning: "coffee express (일상·여행 표현)", pos: "n.", phonetic: "/coffee express/", example: "Enjoy the wonderful coffee express during your trip." },
  "coffee fare": { meaning: "coffee fare (일상·여행 표현)", pos: "n.", phonetic: "/coffee fare/", example: "Enjoy the wonderful coffee fare during your trip." },
  "coffee guide": { meaning: "coffee guide (일상·여행 표현)", pos: "n.", phonetic: "/coffee guide/", example: "Enjoy the wonderful coffee guide during your trip." },
  "coffee kiosk": { meaning: "coffee kiosk (일상·여행 표현)", pos: "n.", phonetic: "/coffee kiosk/", example: "Enjoy the wonderful coffee kiosk during your trip." },
  "coffee line": { meaning: "coffee line (일상·여행 표현)", pos: "n.", phonetic: "/coffee line/", example: "Enjoy the wonderful coffee line during your trip." },
  "coffee lounge": { meaning: "coffee lounge (일상·여행 표현)", pos: "n.", phonetic: "/coffee lounge/", example: "Enjoy the wonderful coffee lounge during your trip." },
  "coffee machine": { meaning: "커피 머신, 커피 추출기", pos: "n.", phonetic: "/ˈkɔːfi məˈʃiːn/", example: "Brew espresso using the automatic coffee machine." },
  "coffee market": { meaning: "coffee market (일상·여행 표현)", pos: "n.", phonetic: "/coffee market/", example: "Enjoy the wonderful coffee market during your trip." },
  "coffee mug": { meaning: "커피 머그잔", pos: "n.", phonetic: "/ˈkɔːfi mʌɡ/", example: "Pour steaming hot black tea into a ceramic coffee mug." },
  "coffee pass": { meaning: "coffee pass (일상·여행 표현)", pos: "n.", phonetic: "/coffee pass/", example: "Enjoy the wonderful coffee pass during your trip." },
  "coffee platter": { meaning: "coffee platter (일상·여행 표현)", pos: "n.", phonetic: "/coffee platter/", example: "Enjoy the wonderful coffee platter during your trip." },
  "coffee room": { meaning: "coffee room (일상·여행 표현)", pos: "n.", phonetic: "/coffee room/", example: "Enjoy the wonderful coffee room during your trip." },
  "coffee shuttle": { meaning: "coffee shuttle (일상·여행 표현)", pos: "n.", phonetic: "/coffee shuttle/", example: "Enjoy the wonderful coffee shuttle during your trip." },
  "coffee special": { meaning: "coffee special (일상·여행 표현)", pos: "n.", phonetic: "/coffee special/", example: "Enjoy the wonderful coffee special during your trip." },
  "coffee spot": { meaning: "coffee spot (일상·여행 표현)", pos: "n.", phonetic: "/coffee spot/", example: "Enjoy the wonderful coffee spot during your trip." },
  "coffee station": { meaning: "coffee station (일상·여행 표현)", pos: "n.", phonetic: "/coffee station/", example: "Enjoy the wonderful coffee station during your trip." },
  "coffee suite": { meaning: "coffee suite (일상·여행 표현)", pos: "n.", phonetic: "/coffee suite/", example: "Enjoy the wonderful coffee suite during your trip." },
  "coffee table": { meaning: "coffee table (일상·여행 표현)", pos: "n.", phonetic: "/coffee table/", example: "Enjoy the wonderful coffee table during your trip." },
  "coffee ticket": { meaning: "coffee ticket (일상·여행 표현)", pos: "n.", phonetic: "/coffee ticket/", example: "Enjoy the wonderful coffee ticket during your trip." },
  "coffee tour": { meaning: "coffee tour (일상·여행 표현)", pos: "n.", phonetic: "/coffee tour/", example: "Enjoy the wonderful coffee tour during your trip." },
  "coffee trail": { meaning: "coffee trail (일상·여행 표현)", pos: "n.", phonetic: "/coffee trail/", example: "Enjoy the wonderful coffee trail during your trip." },
  "coffee view": { meaning: "coffee view (일상·여행 표현)", pos: "n.", phonetic: "/coffee view/", example: "Enjoy the wonderful coffee view during your trip." },
  "coffee walk": { meaning: "coffee walk (일상·여행 표현)", pos: "n.", phonetic: "/coffee walk/", example: "Enjoy the wonderful coffee walk during your trip." },
  "cognition": { meaning: "인지, 인식", pos: "n.", phonetic: "/kɑːɡˈnɪʃn/", example: "Language shapes human cognitive thought." },
  "cognitive": { meaning: "인지의, 인식의", pos: "a.", phonetic: "/ˈkɑːɡnətɪv/", example: "Develop cognitive problem-solving skills." },
  "cohesion": { meaning: "결속, 화합, 응집력", pos: "n.", phonetic: "/koʊˈhiːʒn/", example: "Team cohesion leads to victory." },
  "cohesive": { meaning: "결속력 있는, 단결된", pos: "a.", phonetic: "/koʊˈhiːsɪv/", example: "Write a cohesive and logical essay." },
  "coil": { meaning: "코일, 고리; 감다", pos: "n./v.", phonetic: "/kɔɪl/", example: "A copper electrical wire coil." },
  "coin": { meaning: "동전, 주화; 신조어를 만들다", pos: "n./v.", phonetic: "/kɔɪn/", example: "Drop a coin in the savings piggy bank." },
  "coin laundry": { meaning: "코인 세탁소, 빨래방", pos: "n.", phonetic: "/ˈkɔɪn ˈlɔːndri/", example: "Wash your travel clothes at the 24-hour coin laundry." },
  "coincide": { meaning: "동시에 일어나다, 일치하다", pos: "v.", phonetic: "/ˌkoʊɪnˈsaɪd/", example: "Her birthday coincides with the holiday." },
  "coincidence": { meaning: "우연의 일치", pos: "n.", phonetic: "/koʊˈɪnsɪdəns/", example: "Meeting you here is a wonderful coincidence!" },
  "cold": { meaning: "추운, 차가운; 감기", pos: "a./n.", phonetic: "/koʊld/", example: "Drink hot tea when you catch a cold." },
  "cold brew": { meaning: "콜드브루 더치커피", pos: "n.", phonetic: "/ˌkoʊld ˈbruː/", example: "Enjoy smooth and refreshing iced cold brew coffee." },
  "coleslaw": { meaning: "코울슬로 양배추 샐러드", pos: "n.", phonetic: "/ˈkoʊlslɔː/", example: "Serve fried chicken with crunchy creamy coleslaw." },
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
  "compact mirror": { meaning: "휴대용 손거울", pos: "n.", phonetic: "/ˈkɑːmpækt ˈmɪrər/", example: "Check your makeup using a small compact mirror." },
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
  "complimentary": { meaning: "무료의, 서비스로 주는", pos: "a.", phonetic: "/ˌkɑːmplɪˈmentri/", example: "Enjoy complimentary bottled water in your hotel room." },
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
  "concierge": { meaning: "호텔 컨시어지(안내원)", pos: "n.", phonetic: "/koʊnˈsjerʒ/", example: "Ask the hotel concierge to book restaurant reservations." },
  "concise": { meaning: "간결한, 축약된", pos: "a.", phonetic: "/kənˈsaɪs/", example: "Write concise and clear summaries." },
  "conclude": { meaning: "결론을 내리다, 끝내다", pos: "v.", phonetic: "/kənˈkluːd/", example: "Conclude your speech with inspiring words." },
  "conclusion": { meaning: "결론, 결말", pos: "n.", phonetic: "/kənˈkluːʒn/", example: "Draw a logical conclusion from evidence." },
  "concrete": { meaning: "구체적인; 콘크리트", pos: "a./n.", phonetic: "/ˈkɑːnkriːt/", example: "Give concrete examples for each word." },
  "concur": { meaning: "동의하다, 일치하다", pos: "v.", phonetic: "/kənˈkɜːr/", example: "All teachers concurred with the plan." },
  "condemn": { meaning: "비난하다, 규탄하다, 선고하다", pos: "v.", phonetic: "/kənˈdem/", example: "Condemn all forms of bullying." },
  "condensation": { meaning: "응결, 압축", pos: "n.", phonetic: "/ˌkɑːndenˈseɪʃn/", example: "Water vapor forms condensation on glass." },
  "condense": { meaning: "압축하다, 요약하다", pos: "v.", phonetic: "/kənˈdens/", example: "Condense long passages into key points." },
  "condiments": { meaning: "양념류, 소스류", pos: "n.", phonetic: "/ˈkɑːndɪmənts/", example: "Ketchup and mustard are essential burger condiments." },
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
  "connecting room": { meaning: "커넥팅 룸, 연결 객실", pos: "n.", phonetic: "/kəˈnektɪŋ ruːm/", example: "Families traveling with kids often request connecting rooms." },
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
  "convenience store": { meaning: "편의점", pos: "n.", phonetic: "/kənˈviːniəns stɔːr/", example: "Grab a midnight snack at the 24-hour convenience store." },
  "convenient": { meaning: "편리한, 간편한", pos: "a.", phonetic: "/kənˈviːniənt/", example: "Online shopping is very convenient." },
  "convention": { meaning: "관례, 협약, 대회", pos: "n.", phonetic: "/kənˈvenʃn/", example: "It is a convention to shake hands." },
  "convert": { meaning: "전환하다, 개조하다", pos: "v.", phonetic: "/kənˈvɜːrt/", example: "Convert energy into useful forms." },
  "convince": { meaning: "확신시키다, 설득하다", pos: "v.", phonetic: "/kənˈvɪns/", example: "She convinced me to join the club." },
  "cook": { meaning: "요리하다; 요리사", pos: "v./n.", phonetic: "/kʊk/", example: "My father loves to cook dinner." },
  "cookie": { meaning: "쿠키, 과자", pos: "n.", phonetic: "/ˈkʊki/", example: "Freshly baked chocolate chip cookies." },
  "cookware": { meaning: "조리기구, 조리용품", pos: "n.", phonetic: "/ˈkʊkwer/", example: "The vacation rental kitchen is stocked with stainless cookware." },
  "cool": { meaning: "시원한, 멋진; 식히다", pos: "a./v.", phonetic: "/kuːl/", example: "Enjoy the cool evening breeze." },
  "cooperate": { meaning: "협력하다, 협동하다", pos: "v.", phonetic: "/koʊˈɑːpəreɪt/", example: "Countries must cooperate on climate issues." },
  "cope": { meaning: "대처하다, 극복하다", pos: "v.", phonetic: "/koʊp/", example: "Learn to cope with stress." },
  "core": { meaning: "핵심, 중심부", pos: "n.", phonetic: "/kɔːr/", example: "Focus on the core of the problem." },
  "corkscrew": { meaning: "와인 오프너, 코르크 따개", pos: "n.", phonetic: "/ˈkɔːrkskruː/", example: "Use a sturdy corkscrew to open the vintage wine." },
  "corner": { meaning: "모퉁이, 구석, 코너", pos: "n.", phonetic: "/ˈkɔːrnər/", example: "Turn right at the street corner." },
  "corner suite": { meaning: "코너 스위트룸", pos: "n.", phonetic: "/ˈkɔːrnər swiːt/", example: "The corner suite offers panoramic floor-to-ceiling city views." },
  "correct": { meaning: "맞는, 올바른, 정확한; 바로잡다", pos: "a./v.", phonetic: "/kəˈrekt/", example: "Select the correct English definition." },
  "correspond": { meaning: "일치하다, 서신을 교환하다", pos: "v.", phonetic: "/ˌkɔːrəˈspɑːnd/", example: "Theory must correspond with practice." },
  "cosmetics": { meaning: "화장품", pos: "n.", phonetic: "/kɑːzˈmetɪks/", example: "Browse organic skincare products in the cosmetics shop." },
  "cottage": { meaning: "시골 별장, 오두막집", pos: "n.", phonetic: "/ˈkɑːtɪdʒ/", example: "Spend weekend relaxing at a lakeside cottage." },
  "cotton pad": { meaning: "화장솜", pos: "n.", phonetic: "/ˈkɑːtn pæd/", example: "Apply cleansing toner using a soft cotton pad." },
  "cotton swab": { meaning: "면봉", pos: "n.", phonetic: "/ˈkɑːtn swɑːb/", example: "Use a cotton swab to clean delicate makeup edges." },
  "couch surfing": { meaning: "카우치서핑(무료 숙박 교환)", pos: "n.", phonetic: "/ˈkaʊtʃ ˈsɜːrfɪŋ/", example: "Save travel expenses through local couch surfing." },
  "council": { meaning: "위원회, 의회", pos: "n.", phonetic: "/ˈkaʊnsl/", example: "The city council approved the plan." },
  "count": { meaning: "세다, 계산하다; 수, 총수", pos: "v./n.", phonetic: "/kaʊnt/", example: "Count the number of correct answers." },
  "country": { meaning: "국가, 나라, 시골", pos: "n.", phonetic: "/ˈkʌntri/", example: "Korea is a beautiful country." },
  "countryside": { meaning: "시골, 교외", pos: "n.", phonetic: "/ˈkʌntrisaɪd/", example: "Bicycle through quiet green countryside paths." },
  "coupon code": { meaning: "쿠폰 코드, 할인 코드", pos: "n.", phonetic: "/ˈkuːpɑːn koʊd/", example: "Enter the coupon code at checkout for 20% off." },
  "courage": { meaning: "용기, 담력", pos: "n.", phonetic: "/ˈkɜːrɪdʒ/", example: "It takes courage to speak up." },
  "courier": { meaning: "택배, 배달원", pos: "n.", phonetic: "/ˈkʊriər/", example: "The express courier delivered the package safely." },
  "cousin": { meaning: "사촌", pos: "n.", phonetic: "/ˈkʌzn/", example: "Play video games with my cousin." },
  "cow": { meaning: "암소, 소", pos: "n.", phonetic: "/kaʊ/", example: "Cows graze peacefully in the pasture." },
  "crab cake": { meaning: "크랩 케이크(게살 패티 요리)", pos: "n.", phonetic: "/ˈkræb keɪk/", example: "Savor golden brown Maryland crab cakes with tartar sauce." },
  "cracker": { meaning: "크래커, 바삭한 과자", pos: "n.", phonetic: "/ˈkrækər/", example: "Top salty crackers with cheddar cheese slices." },
  "crash": { meaning: "충돌, 폭락; 충돌하다", pos: "n./v.", phonetic: "/kræʃ/", example: "The stock market crashed." },
  "creamy beef": { meaning: "creamy beef 요리", pos: "n.", phonetic: "/creamy beef/", example: "Order delicious creamy beef at the restaurant." },
  "creamy bread": { meaning: "creamy bread 요리", pos: "n.", phonetic: "/creamy bread/", example: "Order delicious creamy bread at the restaurant." },
  "creamy burger": { meaning: "creamy burger 요리", pos: "n.", phonetic: "/creamy burger/", example: "Order delicious creamy burger at the restaurant." },
  "creamy chicken": { meaning: "creamy chicken 요리", pos: "n.", phonetic: "/creamy chicken/", example: "Order delicious creamy chicken at the restaurant." },
  "creamy crepe": { meaning: "creamy crepe 요리", pos: "n.", phonetic: "/creamy crepe/", example: "Order delicious creamy crepe at the restaurant." },
  "creamy curry": { meaning: "creamy curry 요리", pos: "n.", phonetic: "/creamy curry/", example: "Order delicious creamy curry at the restaurant." },
  "creamy noodle": { meaning: "creamy noodle 요리", pos: "n.", phonetic: "/creamy noodle/", example: "Order delicious creamy noodle at the restaurant." },
  "creamy pasta": { meaning: "creamy pasta 요리", pos: "n.", phonetic: "/creamy pasta/", example: "Order delicious creamy pasta at the restaurant." },
  "creamy pizza": { meaning: "creamy pizza 요리", pos: "n.", phonetic: "/creamy pizza/", example: "Order delicious creamy pizza at the restaurant." },
  "creamy pork": { meaning: "creamy pork 요리", pos: "n.", phonetic: "/creamy pork/", example: "Order delicious creamy pork at the restaurant." },
  "creamy rice": { meaning: "creamy rice 요리", pos: "n.", phonetic: "/creamy rice/", example: "Order delicious creamy rice at the restaurant." },
  "creamy salad": { meaning: "creamy salad 요리", pos: "n.", phonetic: "/creamy salad/", example: "Order delicious creamy salad at the restaurant." },
  "creamy salmon": { meaning: "creamy salmon 요리", pos: "n.", phonetic: "/creamy salmon/", example: "Order delicious creamy salmon at the restaurant." },
  "creamy sandwich": { meaning: "creamy sandwich 요리", pos: "n.", phonetic: "/creamy sandwich/", example: "Order delicious creamy sandwich at the restaurant." },
  "creamy shrimp": { meaning: "creamy shrimp 요리", pos: "n.", phonetic: "/creamy shrimp/", example: "Order delicious creamy shrimp at the restaurant." },
  "creamy soup": { meaning: "creamy soup 요리", pos: "n.", phonetic: "/creamy soup/", example: "Order delicious creamy soup at the restaurant." },
  "creamy taco": { meaning: "creamy taco 요리", pos: "n.", phonetic: "/creamy taco/", example: "Order delicious creamy taco at the restaurant." },
  "creamy tofu": { meaning: "creamy tofu 요리", pos: "n.", phonetic: "/creamy tofu/", example: "Order delicious creamy tofu at the restaurant." },
  "creamy veggie": { meaning: "creamy veggie 요리", pos: "n.", phonetic: "/creamy veggie/", example: "Order delicious creamy veggie at the restaurant." },
  "creamy waffle": { meaning: "creamy waffle 요리", pos: "n.", phonetic: "/creamy waffle/", example: "Order delicious creamy waffle at the restaurant." },
  "create": { meaning: "창조하다, 만들다", pos: "v.", phonetic: "/kriˈeɪt/", example: "Artists create beautiful works." },
  "creature": { meaning: "생물, 동물", pos: "n.", phonetic: "/ˈkriːtʃər/", example: "Every creature deserves respect." },
  "crepe": { meaning: "크레이프, 크레페", pos: "n.", phonetic: "/kreɪp/", example: "Order a warm crepe stuffed with Nutella and strawberries." },
  "crisis": { meaning: "위기, 위급", pos: "n.", phonetic: "/ˈkraɪsɪs/", example: "The financial crisis affected millions." },
  "crispy beef": { meaning: "crispy beef 요리", pos: "n.", phonetic: "/crispy beef/", example: "Order delicious crispy beef at the restaurant." },
  "crispy bread": { meaning: "crispy bread 요리", pos: "n.", phonetic: "/crispy bread/", example: "Order delicious crispy bread at the restaurant." },
  "crispy burger": { meaning: "crispy burger 요리", pos: "n.", phonetic: "/crispy burger/", example: "Order delicious crispy burger at the restaurant." },
  "crispy chicken": { meaning: "crispy chicken 요리", pos: "n.", phonetic: "/crispy chicken/", example: "Order delicious crispy chicken at the restaurant." },
  "crispy crepe": { meaning: "crispy crepe 요리", pos: "n.", phonetic: "/crispy crepe/", example: "Order delicious crispy crepe at the restaurant." },
  "crispy curry": { meaning: "crispy curry 요리", pos: "n.", phonetic: "/crispy curry/", example: "Order delicious crispy curry at the restaurant." },
  "crispy noodle": { meaning: "crispy noodle 요리", pos: "n.", phonetic: "/crispy noodle/", example: "Order delicious crispy noodle at the restaurant." },
  "crispy pasta": { meaning: "crispy pasta 요리", pos: "n.", phonetic: "/crispy pasta/", example: "Order delicious crispy pasta at the restaurant." },
  "crispy pizza": { meaning: "crispy pizza 요리", pos: "n.", phonetic: "/crispy pizza/", example: "Order delicious crispy pizza at the restaurant." },
  "crispy pork": { meaning: "crispy pork 요리", pos: "n.", phonetic: "/crispy pork/", example: "Order delicious crispy pork at the restaurant." },
  "crispy rice": { meaning: "crispy rice 요리", pos: "n.", phonetic: "/crispy rice/", example: "Order delicious crispy rice at the restaurant." },
  "crispy salad": { meaning: "crispy salad 요리", pos: "n.", phonetic: "/crispy salad/", example: "Order delicious crispy salad at the restaurant." },
  "crispy salmon": { meaning: "crispy salmon 요리", pos: "n.", phonetic: "/crispy salmon/", example: "Order delicious crispy salmon at the restaurant." },
  "crispy sandwich": { meaning: "crispy sandwich 요리", pos: "n.", phonetic: "/crispy sandwich/", example: "Order delicious crispy sandwich at the restaurant." },
  "crispy shrimp": { meaning: "crispy shrimp 요리", pos: "n.", phonetic: "/crispy shrimp/", example: "Order delicious crispy shrimp at the restaurant." },
  "crispy soup": { meaning: "crispy soup 요리", pos: "n.", phonetic: "/crispy soup/", example: "Order delicious crispy soup at the restaurant." },
  "crispy taco": { meaning: "crispy taco 요리", pos: "n.", phonetic: "/crispy taco/", example: "Order delicious crispy taco at the restaurant." },
  "crispy tofu": { meaning: "crispy tofu 요리", pos: "n.", phonetic: "/crispy tofu/", example: "Order delicious crispy tofu at the restaurant." },
  "crispy veggie": { meaning: "crispy veggie 요리", pos: "n.", phonetic: "/crispy veggie/", example: "Order delicious crispy veggie at the restaurant." },
  "crispy waffle": { meaning: "crispy waffle 요리", pos: "n.", phonetic: "/crispy waffle/", example: "Order delicious crispy waffle at the restaurant." },
  "criteria": { meaning: "기준, 표준 (복수)", pos: "n.", phonetic: "/kraɪˈtɪriə/", example: "Set clear criteria for evaluation." },
  "critical": { meaning: "비판적인, 중요한, 위독한", pos: "a.", phonetic: "/ˈkrɪtɪkl/", example: "Critical thinking is essential." },
  "croissant": { meaning: "크루아상", pos: "n.", phonetic: "/krwɑːˈsɑːŋ/", example: "Enjoy a buttery flaky croissant with your morning coffee." },
  "crossbody bag": { meaning: "크로스백, 어깨걸이 가방", pos: "n.", phonetic: "/ˈkrɔːsbɑːdi bæɡ/", example: "Keep your wallet secure inside a zipped crossbody bag." },
  "crouton": { meaning: "크루통(수프/샐러드용 구운 빵 조각)", pos: "n.", phonetic: "/ˈkruːtɑːn/", example: "Sprinkle crispy garlic croutons over Caesar salad." },
  "crucial": { meaning: "결정적인, 중대한", pos: "a.", phonetic: "/ˈkruːʃl/", example: "Timing is crucial in business." },
  "cruise ship": { meaning: "크루즈 유람선", pos: "n.", phonetic: "/ˈkruːz ʃɪp/", example: "Board the luxury cruise ship for a Mediterranean tour." },
  "cucumber": { meaning: "오이", pos: "n.", phonetic: "/ˈkjuːkʌmbər/", example: "Slice crisp cucumber into fresh summer salads." },
  "cultivate": { meaning: "경작하다, 함양하다", pos: "v.", phonetic: "/ˈkʌltɪveɪt/", example: "Cultivate good reading habits." },
  "cup": { meaning: "컵, 잔, 우승컵", pos: "n.", phonetic: "/kʌp/", example: "A cup of warm green tea." },
  "cupcake": { meaning: "컵케이크", pos: "n.", phonetic: "/ˈkʌpkeɪk/", example: "Decorate vanilla cupcakes with colorful sprinkles." },
  "cure": { meaning: "치료하다; 치료, 치유법", pos: "v./n.", phonetic: "/kjʊr/", example: "Scientists seek a cure for cancer." },
  "curfew": { meaning: "통금 시간", pos: "n.", phonetic: "/ˈkɜːrfjuː/", example: "Youth hostels often have a midnight curfew." },
  "curiosity": { meaning: "호기심, 궁금증", pos: "n.", phonetic: "/ˌkjʊriˈɑːsəti/", example: "Curiosity drives scientific discovery." },
  "current": { meaning: "현재의; 흐름, 전류", pos: "a./n.", phonetic: "/ˈkɜːrənt/", example: "Current trends indicate growth." },
  "curry": { meaning: "카레", pos: "n.", phonetic: "/ˈkɜːri/", example: "Simmer aromatic chicken curry with jasmine rice." },
  "custard": { meaning: "커스터드 크림", pos: "n.", phonetic: "/ˈkʌstərd/", example: "Pour warm sweet custard over apple pie." },
  "cut": { meaning: "자르다, 베다; 상처", pos: "v./n.", phonetic: "/kʌt/", example: "Cut the paper with safety scissors." },
  "cutlery": { meaning: "수저류, 나이프·포크류", pos: "n.", phonetic: "/ˈkʌtləri/", example: "Set the dining table with polished silverware cutlery." },
  "cycling": { meaning: "자전거 타기, 사이클링", pos: "n.", phonetic: "/ˈsaɪklɪŋ/", example: "Go cycling along the Han river park trail." },
  "dad": { meaning: "아빠, 아버지", pos: "n.", phonetic: "/dæd/", example: "Dad cooked delicious breakfast." },
  "dairy-free": { meaning: "유제품이 들어있지 않은", pos: "a.", phonetic: "/ˈderi friː/", example: "Please order dairy-free ice cream for vegans." },
  "damage": { meaning: "손상, 피해; 손해를 입히다", pos: "n./v.", phonetic: "/ˈdæmɪdʒ/", example: "Storms caused severe crop damage." },
  "dance": { meaning: "춤추다; 춤, 무용", pos: "v./n.", phonetic: "/dæns/", example: "Dance to cheerful pop music." },
  "dandelion tea": { meaning: "민들레차", pos: "n.", phonetic: "/ˈdændɪlaɪən tiː/", example: "Drink roasted dandelion tea as a herbal coffee substitute." },
  "danger": { meaning: "위험, 위기", pos: "n.", phonetic: "/ˈdeɪndʒər/", example: "Be aware of road dangers." },
  "dare": { meaning: "감히 ~하다, 도전하다", pos: "v.", phonetic: "/der/", example: "Dare to pursue your biggest dreams." },
  "dark": { meaning: "어두운, 캄캄한; 어둠", pos: "a./n.", phonetic: "/dɑːrk/", example: "The room got completely dark at night." },
  "dark roast": { meaning: "다크 로스트, 강배전 커피", pos: "n.", phonetic: "/ˌdɑːrk ˈroʊst/", example: "I love the smoky bold aroma of dark roast coffee." },
  "darkness": { meaning: "어둠, 암흑", pos: "n.", phonetic: "/ˈdɑːrknəs/", example: "Light shines brightest in darkness." },
  "data": { meaning: "자료, 데이터, 정보", pos: "n.", phonetic: "/ˈdeɪtə/", example: "Analyze data with precision." },
  "database": { meaning: "데이터베이스, 자료 기지", pos: "n.", phonetic: "/ˈdeɪtəbeɪs/", example: "The database stores all word entries." },
  "date": { meaning: "날짜, 데이트; 날짜를 적다", pos: "n./v.", phonetic: "/deɪt/", example: "What is today's date?" },
  "daughter": { meaning: "딸", pos: "n.", phonetic: "/ˈdɔːtər/", example: "Parents are deeply proud of their daughter." },
  "day": { meaning: "하루, 날, 낮", pos: "n.", phonetic: "/deɪ/", example: "Have a wonderful productive day!" },
  "day trip": { meaning: "당일치기 여행", pos: "n.", phonetic: "/ˈdeɪ trɪp/", example: "Take a relaxing day trip to the coastal town." },
  "daypack": { meaning: "소형 배낭, 데이팩", pos: "n.", phonetic: "/ˈdeɪpæk/", example: "Carry your water bottle and camera in a lightweight daypack." },
  "dead": { meaning: "죽은, 생명이 없는", pos: "a.", phonetic: "/ded/", example: "Dead autumn leaves fell to the ground." },
  "deadline": { meaning: "마감일, 기한", pos: "n.", phonetic: "/ˈdedlaɪn/", example: "Meet the project deadline." },
  "deal": { meaning: "다루다, 거래하다; 거래", pos: "v./n.", phonetic: "/diːl/", example: "Deal with stress constructively." },
  "dear": { meaning: "친애하는, 소중한", pos: "a.", phonetic: "/dɪr/", example: "Dear friend, thank you for your support." },
  "debate": { meaning: "토론, 논쟁; 토론하다", pos: "n./v.", phonetic: "/dɪˈbeɪt/", example: "Participate in the school debate." },
  "debt": { meaning: "빚, 부채, 은혜", pos: "n.", phonetic: "/det/", example: "Pay off student loan debts." },
  "decade": { meaning: "10년, 10년간", pos: "n.", phonetic: "/ˈdekeɪd/", example: "Technology evolved over the last decade." },
  "decaf": { meaning: "디카페인 커피", pos: "n.", phonetic: "/ˈdiːkæf/", example: "Could I have a cup of iced decaf coffee please?" },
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
  "deep dish pizza": { meaning: "시카고 딥디쉬 피자", pos: "n.", phonetic: "/ˌdiːp ˈdɪʃ ˈpiːtsə/", example: "Share a cheesy Chicago style deep dish pizza." },
  "defend": { meaning: "방어하다, 옹호하다", pos: "v.", phonetic: "/dɪˈfend/", example: "Defend your opinion with sound logic." },
  "defense": { meaning: "방어, 수비, 변호", pos: "n.", phonetic: "/dɪˈfens/", example: "Strong defense wins games." },
  "deficit": { meaning: "적자, 부족액, 결손", pos: "n.", phonetic: "/ˈdefɪsɪt/", example: "Reduce the national budget deficit." },
  "define": { meaning: "정의하다, 한정하다", pos: "v.", phonetic: "/dɪˈfaɪn/", example: "Define the term precisely in the dictionary." },
  "definite": { meaning: "명확한, 확정된", pos: "a.", phonetic: "/ˈdefɪnət/", example: "We have a definite study plan." },
  "delay": { meaning: "지연시키다, 미루다; 지연", pos: "v./n.", phonetic: "/dɪˈleɪ/", example: "Never delay what you can do today." },
  "deliberate": { meaning: "의도적인, 신중한; 숙고하다", pos: "a./v.", phonetic: "/dɪˈlɪbərət/", example: "A deliberate choice based on facts." },
  "delicate": { meaning: "섬세한, 연약한, 정교한", pos: "a.", phonetic: "/ˈdelɪkət/", example: "Handle delicate ceramic bowls gently." },
  "delicatessen": { meaning: "델리카트슨, 고급 조리 식품점", pos: "n.", phonetic: "/ˌdelɪkəˈtesn/", example: "Buy pastrami sandwiches from the corner delicatessen." },
  "delight": { meaning: "기쁨, 즐거움; 기쁘게 하다", pos: "n./v.", phonetic: "/dɪˈlaɪt/", example: "The performance was a pure delight." },
  "deliver": { meaning: "배달하다, 연설하다, 전달하다", pos: "v.", phonetic: "/dɪˈlɪvər/", example: "Deliver a speech on stage." },
  "demand": { meaning: "요구하다; 수요, 요구", pos: "v./n.", phonetic: "/dɪˈmænd/", example: "High demand for artificial intelligence experts." },
  "democracy": { meaning: "민주주의, 민주국가", pos: "n.", phonetic: "/dɪˈmɑːkrəsi/", example: "Democracy values every individual's voice." },
  "demonstrate": { meaning: "입증하다, 시연하다, 시위하다", pos: "v.", phonetic: "/ˈdemənstreɪt/", example: "Demonstrate scientific experiments in lab." },
  "dense": { meaning: "밀집한, 빽빽한, 짙은", pos: "a.", phonetic: "/dens/", example: "Walk through a dense pine forest." },
  "dental floss": { meaning: "치실", pos: "n.", phonetic: "/ˌdentl ˈflɔːs/", example: "Use dental floss daily to protect your teeth." },
  "deny": { meaning: "부인하다, 거절하다", pos: "v.", phonetic: "/dɪˈnaɪ/", example: "No one can deny her achievements." },
  "deodorant": { meaning: "데오도란트, 땀냄새 억제제", pos: "n.", phonetic: "/diˈoʊdərənt/", example: "Pack stick deodorant for your summer trip." },
  "depart": { meaning: "출발하다, 떠나다", pos: "v.", phonetic: "/dɪˈpɑːrt/", example: "The train departs at seven." },
  "department": { meaning: "부서, 학과, 매장", pos: "n.", phonetic: "/dɪˈpɑːrtmənt/", example: "Apply to the English literature department." },
  "departure lounge": { meaning: "출국 대합실, 출발 라운지", pos: "n.", phonetic: "/dɪˈpɑːrtʃər laʊndʒ/", example: "Relax in the airline departure lounge before boarding." },
  "departure tax": { meaning: "출국세", pos: "n.", phonetic: "/dɪˈpɑːrtʃər tæks/", example: "The airport departure tax is included in your airfare." },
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
  "dessert spoon": { meaning: "디저트 스푼", pos: "n.", phonetic: "/dɪˈzɜːrt spuːn/", example: "Use the small dessert spoon for chocolate mousse." },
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
  "digital camera": { meaning: "디지털 카메라", pos: "n.", phonetic: "/ˌdɪdʒɪtl ˈkæmrə/", example: "Capture high-resolution vacation photos with a digital camera." },
  "digital charger": { meaning: "digital charger 기기", pos: "n.", phonetic: "/digital charger/", example: "Use the digital charger for convenience in daily life." },
  "digital device": { meaning: "digital device 기기", pos: "n.", phonetic: "/digital device/", example: "Use the digital device for convenience in daily life." },
  "digital display": { meaning: "digital display 기기", pos: "n.", phonetic: "/digital display/", example: "Use the digital display for convenience in daily life." },
  "digital earphone": { meaning: "digital earphone 기기", pos: "n.", phonetic: "/digital earphone/", example: "Use the digital earphone for convenience in daily life." },
  "digital gadget": { meaning: "digital gadget 기기", pos: "n.", phonetic: "/digital gadget/", example: "Use the digital gadget for convenience in daily life." },
  "digital headset": { meaning: "digital headset 기기", pos: "n.", phonetic: "/digital headset/", example: "Use the digital headset for convenience in daily life." },
  "digital keyboard": { meaning: "digital keyboard 기기", pos: "n.", phonetic: "/digital keyboard/", example: "Use the digital keyboard for convenience in daily life." },
  "digital monitor": { meaning: "digital monitor 기기", pos: "n.", phonetic: "/digital monitor/", example: "Use the digital monitor for convenience in daily life." },
  "digital mouse": { meaning: "digital mouse 기기", pos: "n.", phonetic: "/digital mouse/", example: "Use the digital mouse for convenience in daily life." },
  "digital nomad": { meaning: "디지털 노마드, 원격 근무자", pos: "n.", phonetic: "/ˌdɪdʒɪtl ˈnoʊmæd/", example: "Many digital nomads work remotely while traveling." },
  "digital pointer": { meaning: "digital pointer 기기", pos: "n.", phonetic: "/digital pointer/", example: "Use the digital pointer for convenience in daily life." },
  "digital scanner": { meaning: "digital scanner 기기", pos: "n.", phonetic: "/digital scanner/", example: "Use the digital scanner for convenience in daily life." },
  "digital sensor": { meaning: "digital sensor 기기", pos: "n.", phonetic: "/digital sensor/", example: "Use the digital sensor for convenience in daily life." },
  "digital socket": { meaning: "digital socket 기기", pos: "n.", phonetic: "/digital socket/", example: "Use the digital socket for convenience in daily life." },
  "digital speaker": { meaning: "digital speaker 기기", pos: "n.", phonetic: "/digital speaker/", example: "Use the digital speaker for convenience in daily life." },
  "digital tracker": { meaning: "digital tracker 기기", pos: "n.", phonetic: "/digital tracker/", example: "Use the digital tracker for convenience in daily life." },
  "dignity": { meaning: "존엄성, 위엄", pos: "n.", phonetic: "/ˈdɪɡnəti/", example: "Treat everyone with dignity." },
  "dilemma": { meaning: "딜레마, 진퇴양난", pos: "n.", phonetic: "/dɪˈlemə/", example: "She faced a moral dilemma." },
  "dimension": { meaning: "차원, 크기, 측면", pos: "n.", phonetic: "/daɪˈmenʃn/", example: "Consider all dimensions of the problem." },
  "diminish": { meaning: "줄이다, 감소시키다", pos: "v.", phonetic: "/dɪˈmɪnɪʃ/", example: "Nothing can diminish her achievements." },
  "dining area": { meaning: "식사 공간, 식당 구역", pos: "n.", phonetic: "/ˈdaɪnɪŋ ˈeriə/", example: "Gather around the spacious dining area for breakfast." },
  "dining car": { meaning: "식당칸 (열차)", pos: "n.", phonetic: "/ˈdaɪnɪŋ kɑːr/", example: "Have hot soup in the train's dining car." },
  "dinner": { meaning: "저녁 식사, 만찬", pos: "n.", phonetic: "/ˈdɪnər/", example: "Eat healthy dinner with your family." },
  "dinner basket": { meaning: "dinner basket (일상·여행 표현)", pos: "n.", phonetic: "/dinner basket/", example: "Enjoy the wonderful dinner basket during your trip." },
  "dinner booth": { meaning: "dinner booth (일상·여행 표현)", pos: "n.", phonetic: "/dinner booth/", example: "Enjoy the wonderful dinner booth during your trip." },
  "dinner breeze": { meaning: "dinner breeze (일상·여행 표현)", pos: "n.", phonetic: "/dinner breeze/", example: "Enjoy the wonderful dinner breeze during your trip." },
  "dinner buffet": { meaning: "디너 뷔페", pos: "n.", phonetic: "/dinner buffet/", example: "Enjoy the wonderful dinner buffet during your trip." },
  "dinner cafe": { meaning: "dinner cafe (일상·여행 표현)", pos: "n.", phonetic: "/dinner cafe/", example: "Enjoy the wonderful dinner cafe during your trip." },
  "dinner card": { meaning: "dinner card (일상·여행 표현)", pos: "n.", phonetic: "/dinner card/", example: "Enjoy the wonderful dinner card during your trip." },
  "dinner corner": { meaning: "dinner corner (일상·여행 표현)", pos: "n.", phonetic: "/dinner corner/", example: "Enjoy the wonderful dinner corner during your trip." },
  "dinner counter": { meaning: "dinner counter (일상·여행 표현)", pos: "n.", phonetic: "/dinner counter/", example: "Enjoy the wonderful dinner counter during your trip." },
  "dinner deck": { meaning: "dinner deck (일상·여행 표현)", pos: "n.", phonetic: "/dinner deck/", example: "Enjoy the wonderful dinner deck during your trip." },
  "dinner express": { meaning: "dinner express (일상·여행 표현)", pos: "n.", phonetic: "/dinner express/", example: "Enjoy the wonderful dinner express during your trip." },
  "dinner fare": { meaning: "dinner fare (일상·여행 표현)", pos: "n.", phonetic: "/dinner fare/", example: "Enjoy the wonderful dinner fare during your trip." },
  "dinner guide": { meaning: "dinner guide (일상·여행 표현)", pos: "n.", phonetic: "/dinner guide/", example: "Enjoy the wonderful dinner guide during your trip." },
  "dinner kiosk": { meaning: "dinner kiosk (일상·여행 표현)", pos: "n.", phonetic: "/dinner kiosk/", example: "Enjoy the wonderful dinner kiosk during your trip." },
  "dinner line": { meaning: "dinner line (일상·여행 표현)", pos: "n.", phonetic: "/dinner line/", example: "Enjoy the wonderful dinner line during your trip." },
  "dinner lounge": { meaning: "dinner lounge (일상·여행 표현)", pos: "n.", phonetic: "/dinner lounge/", example: "Enjoy the wonderful dinner lounge during your trip." },
  "dinner market": { meaning: "dinner market (일상·여행 표현)", pos: "n.", phonetic: "/dinner market/", example: "Enjoy the wonderful dinner market during your trip." },
  "dinner pass": { meaning: "dinner pass (일상·여행 표현)", pos: "n.", phonetic: "/dinner pass/", example: "Enjoy the wonderful dinner pass during your trip." },
  "dinner platter": { meaning: "dinner platter (일상·여행 표현)", pos: "n.", phonetic: "/dinner platter/", example: "Enjoy the wonderful dinner platter during your trip." },
  "dinner roll": { meaning: "모닝빵, 디너 롤", pos: "n.", phonetic: "/ˈdɪnər roʊl/", example: "Pass the warm buttered dinner rolls around the table." },
  "dinner room": { meaning: "dinner room (일상·여행 표현)", pos: "n.", phonetic: "/dinner room/", example: "Enjoy the wonderful dinner room during your trip." },
  "dinner shuttle": { meaning: "dinner shuttle (일상·여행 표현)", pos: "n.", phonetic: "/dinner shuttle/", example: "Enjoy the wonderful dinner shuttle during your trip." },
  "dinner special": { meaning: "dinner special (일상·여행 표현)", pos: "n.", phonetic: "/dinner special/", example: "Enjoy the wonderful dinner special during your trip." },
  "dinner spot": { meaning: "dinner spot (일상·여행 표현)", pos: "n.", phonetic: "/dinner spot/", example: "Enjoy the wonderful dinner spot during your trip." },
  "dinner station": { meaning: "dinner station (일상·여행 표현)", pos: "n.", phonetic: "/dinner station/", example: "Enjoy the wonderful dinner station during your trip." },
  "dinner suite": { meaning: "dinner suite (일상·여행 표현)", pos: "n.", phonetic: "/dinner suite/", example: "Enjoy the wonderful dinner suite during your trip." },
  "dinner table": { meaning: "dinner table (일상·여행 표현)", pos: "n.", phonetic: "/dinner table/", example: "Enjoy the wonderful dinner table during your trip." },
  "dinner ticket": { meaning: "dinner ticket (일상·여행 표현)", pos: "n.", phonetic: "/dinner ticket/", example: "Enjoy the wonderful dinner ticket during your trip." },
  "dinner tour": { meaning: "dinner tour (일상·여행 표현)", pos: "n.", phonetic: "/dinner tour/", example: "Enjoy the wonderful dinner tour during your trip." },
  "dinner trail": { meaning: "dinner trail (일상·여행 표현)", pos: "n.", phonetic: "/dinner trail/", example: "Enjoy the wonderful dinner trail during your trip." },
  "dinner view": { meaning: "dinner view (일상·여행 표현)", pos: "n.", phonetic: "/dinner view/", example: "Enjoy the wonderful dinner view during your trip." },
  "dinner walk": { meaning: "dinner walk (일상·여행 표현)", pos: "n.", phonetic: "/dinner walk/", example: "Enjoy the wonderful dinner walk during your trip." },
  "dinnerware": { meaning: "식기류", pos: "n.", phonetic: "/ˈdɪnərwer/", example: "Set the holiday table with porcelain dinnerware." },
  "direct": { meaning: "직접적인; 지시하다", pos: "a./v.", phonetic: "/dɪˈrekt/", example: "Give me a direct answer." },
  "direct flight": { meaning: "직항 항공편", pos: "n.", phonetic: "/dəˈrekt flaɪt/", example: "Booking a direct flight saves hours of travel time." },
  "dirty": { meaning: "더러운, 지저분한", pos: "a.", phonetic: "/ˈdɜːrti/", example: "Wash your dirty hands with soap." },
  "disaster": { meaning: "재난, 재해, 참사", pos: "n.", phonetic: "/dɪˈzæstər/", example: "The earthquake was a natural disaster." },
  "discipline": { meaning: "규율, 학문; 훈련하다", pos: "n./v.", phonetic: "/ˈdɪsəplɪn/", example: "Self-discipline is key to success." },
  "discount coupon": { meaning: "할인 쿠폰", pos: "n.", phonetic: "/ˈdɪskaʊnt ˈkuːpɑːn/", example: "Present this discount coupon at the outlet store." },
  "discover": { meaning: "발견하다, 알아내다", pos: "v.", phonetic: "/dɪˈskʌvər/", example: "Columbus discovered America." },
  "discrimination": { meaning: "차별, 구별", pos: "n.", phonetic: "/dɪˌskrɪmɪˈneɪʃn/", example: "Fight against racial discrimination." },
  "dish": { meaning: "접시, 요리", pos: "n.", phonetic: "/dɪʃ/", example: "Help wash the dishes after dinner." },
  "dishwasher": { meaning: "식기세척기", pos: "n.", phonetic: "/ˈdɪʃwɔːʃər/", example: "Load dirty plates and bowls into the dishwasher." },
  "dishwashing liquid": { meaning: "주방 세제", pos: "n.", phonetic: "/ˈdɪʃwɔːʃɪŋ ˈlɪkwɪd/", example: "Wash frying pans with grease-cutting dishwashing liquid." },
  "dismiss": { meaning: "해고하다, 무시하다, 기각하다", pos: "v.", phonetic: "/dɪsˈmɪs/", example: "Don't dismiss their concerns." },
  "display": { meaning: "전시, 표시; 보여주다", pos: "n./v.", phonetic: "/dɪˈspleɪ/", example: "The screen displays the search results." },
  "dispute": { meaning: "분쟁, 논쟁; 이의를 제기하다", pos: "n./v.", phonetic: "/dɪˈspjuːt/", example: "The dispute was resolved in court." },
  "distinct": { meaning: "뚜렷한, 별개의", pos: "a.", phonetic: "/dɪˈstɪŋkt/", example: "Each culture has distinct traditions." },
  "distinguish": { meaning: "구별하다, 분간하다", pos: "v.", phonetic: "/dɪˈstɪŋɡwɪʃ/", example: "Distinguish fact from opinion." },
  "distribute": { meaning: "분배하다, 배포하다", pos: "v.", phonetic: "/dɪˈstrɪbjuːt/", example: "Distribute the resources evenly." },
  "disturb": { meaning: "방해하다, 불안하게 하다", pos: "v.", phonetic: "/dɪˈstɜːrb/", example: "Please do not disturb." },
  "diverse": { meaning: "다양한, 여러 가지의", pos: "a.", phonetic: "/daɪˈvɜːrs/", example: "Diverse opinions enrich discussion." },
  "docking station": { meaning: "도킹 스테이션", pos: "n.", phonetic: "/ˈdɑːkɪŋ ˈsteɪʃn/", example: "Connect your laptop to the desktop docking station." },
  "document": { meaning: "문서, 기록; 기록하다", pos: "n./v.", phonetic: "/ˈdɑːkjumənt/", example: "Document your findings carefully." },
  "dog": { meaning: "개, 강아지", pos: "n.", phonetic: "/dɔːɡ/", example: "A loyal dog wags its tail happily." },
  "doggy bag": { meaning: "남은 음식 포장용 봉투", pos: "n.", phonetic: "/ˈdɔːɡi bæɡ/", example: "Could you pack the leftover pizza in a doggy bag?" },
  "doll": { meaning: "인형", pos: "n.", phonetic: "/dɑːl/", example: "A pretty stuffed teddy bear doll." },
  "domestic": { meaning: "국내의, 가정의", pos: "a.", phonetic: "/dəˈmestɪk/", example: "Domestic demand is increasing." },
  "dominate": { meaning: "지배하다, 우위를 차지하다", pos: "v.", phonetic: "/ˈdɑːmɪneɪt/", example: "One company dominates the market." },
  "donair": { meaning: "도네르 케밥", pos: "n.", phonetic: "/ˈdoʊner/", example: "Grab a warm lamb donair wrap with garlic sauce." },
  "donate": { meaning: "기부하다, 기증하다", pos: "v.", phonetic: "/ˈdoʊneɪt/", example: "Donate to charity when you can." },
  "door": { meaning: "문, 출입구", pos: "n.", phonetic: "/dɔːr/", example: "Please knock before opening the door." },
  "doorknob": { meaning: "문고리, 도어록 손잡이", pos: "n.", phonetic: "/ˈdɔːrnɑːb/", example: "Hang the 'Do Not Disturb' sign on the doorknob." },
  "dormitory room": { meaning: "도미토리룸, 다인실 침실", pos: "n.", phonetic: "/ˈdɔːrmətɔːri ruːm/", example: "Stay in a clean 4-bed hostel dormitory room." },
  "double room": { meaning: "더블룸, 2인실", pos: "n.", phonetic: "/ˌdʌbl ˈruːm/", example: "Book a quiet double room with a queen bed." },
  "doubt": { meaning: "의심; 의심하다", pos: "n./v.", phonetic: "/daʊt/", example: "I doubt his sincerity." },
  "doughnut": { meaning: "도넛", pos: "n.", phonetic: "/ˈdoʊnʌt/", example: "Eat a sweet sugar-glazed doughnut with black coffee." },
  "down jacket": { meaning: "패딩 점퍼, 다운 재킷", pos: "n.", phonetic: "/ˈdaʊn ˈdʒækɪt/", example: "Wear a thick down jacket in snowy weather." },
  "downtown tour": { meaning: "도심 투어", pos: "n.", phonetic: "/ˈdaʊntaʊn tʊr/", example: "Join a walking downtown tour of historic monuments." },
  "dramatic": { meaning: "극적인, 급격한", pos: "a.", phonetic: "/drəˈmætɪk/", example: "A dramatic increase was observed." },
  "draw": { meaning: "그리다, 끌어당기다; 무승부", pos: "v./n.", phonetic: "/drɔː/", example: "Draw a landscape with colored pencils." },
  "dream": { meaning: "꿈꾸다; 꿈, 희망", pos: "v./n.", phonetic: "/driːm/", example: "Follow your dreams with passion." },
  "dress": { meaning: "옷을 입다; 드레스, 옷", pos: "v./n.", phonetic: "/dres/", example: "Wear a neat dress for the ceremony." },
  "dress code": { meaning: "복장 규정, 드레스 코드", pos: "n.", phonetic: "/ˈdres koʊd/", example: "This fine dining restaurant requires a formal dress code." },
  "dressing room": { meaning: "분장실, 피팅룸", pos: "n.", phonetic: "/ˈdresɪŋ ruːm/", example: "Try the coat on in the dressing room." },
  "drink": { meaning: "마시다; 음료", pos: "v./n.", phonetic: "/drɪŋk/", example: "Drink plenty of water every day." },
  "drip coffee": { meaning: "드립 커피", pos: "n.", phonetic: "/ˈdrɪp ˈkɔːfi/", example: "Slowly pour hot water for hand drip coffee." },
  "drive": { meaning: "운전하다, 몰다; 드라이브", pos: "v./n.", phonetic: "/draɪv/", example: "Drive safely on the highway." },
  "drive-thru": { meaning: "드라이브스루", pos: "n.", phonetic: "/ˈdraɪv θruː/", example: "Order burgers quickly through the drive-thru window." },
  "driving license": { meaning: "운전면허증", pos: "n.", phonetic: "/ˈdraɪvɪŋ ˈlaɪsns/", example: "Show your international driving license to rent a car." },
  "dry": { meaning: "마른, 건조한; 말리다", pos: "a./v.", phonetic: "/draɪ/", example: "Dry your wet hair with a towel." },
  "dry cleaning": { meaning: "드라이클리닝", pos: "n.", phonetic: "/ˌdraɪ ˈkliːnɪŋ/", example: "Send your wool winter coat for dry cleaning." },
  "duck": { meaning: "오리; 몸을 웅크리다", pos: "n./v.", phonetic: "/dʌk/", example: "Ducks swim gracefully in the pond." },
  "duffel bag": { meaning: "더플백, 원통형 여행 가방", pos: "n.", phonetic: "/ˈdʌfl bæɡ/", example: "Pack gym clothes into a canvas duffel bag." },
  "dumpling": { meaning: "만두, 딤섬", pos: "n.", phonetic: "/ˈdʌmplɪŋ/", example: "Order a basket of steamed pork dumplings." },
  "duration": { meaning: "지속 기간, 기한", pos: "n.", phonetic: "/duˈreɪʃn/", example: "Stay seated for the duration of the flight." },
  "duty": { meaning: "의무, 임무, 관세", pos: "n.", phonetic: "/ˈduːti/", example: "It is our duty to protect nature." },
  "duty-free shop": { meaning: "면세점", pos: "n.", phonetic: "/ˌduːti ˈfriː ʃɑːp/", example: "Buy perfume and chocolates at the airport duty-free shop." },
  "dynamic": { meaning: "역동적인, 활발한", pos: "a.", phonetic: "/daɪˈnæmɪk/", example: "A dynamic and engaging learning environment." },
  "eager": { meaning: "열망하는, 간절한", pos: "a.", phonetic: "/ˈiːɡər/", example: "Students are eager to learn new words." },
  "ear": { meaning: "귀, 청력, 이삭", pos: "n.", phonetic: "/ɪr/", example: "Listen with an attentive ear." },
  "earbuds": { meaning: "이어폰, 무선 이어폰", pos: "n.", phonetic: "/ˈɪrbʌdz/", example: "Listen to travel podcasts on wireless earbuds." },
  "early": { meaning: "일찍, 이른; 일찍이", pos: "a./ad.", phonetic: "/ˈɜːrli/", example: "The early bird catches the worm." },
  "earmuffs": { meaning: "귀마개, 방한 귀덮개", pos: "n.", phonetic: "/ˈɪrmʌfs/", example: "Wear fleece earmuffs in freezing winter wind." },
  "earn": { meaning: "벌다, 얻다, 획득하다", pos: "v.", phonetic: "/ɜːrn/", example: "Earn praise for diligent study." },
  "earplugs": { meaning: "귀마개 (소음 방지용)", pos: "n.", phonetic: "/ˈɪrplʌɡz/", example: "Use soft earplugs to sleep peacefully during flights." },
  "earth": { meaning: "지구, 땅, 흙", pos: "n.", phonetic: "/ɜːrθ/", example: "Earth is the third planet from the Sun." },
  "earthquake": { meaning: "지진", pos: "n.", phonetic: "/ˈɜːrθkweɪk/", example: "Buildings were reinforced against earthquakes." },
  "ease": { meaning: "완화하다; 편안함, 쉬움", pos: "v./n.", phonetic: "/iːz/", example: "Ease test anxiety with deep breaths." },
  "east": { meaning: "동쪽, 동부; 동쪽의", pos: "n./a.", phonetic: "/iːst/", example: "The sun rises in the east." },
  "easy": { meaning: "쉬운, 수월한, 편안한", pos: "a.", phonetic: "/ˈiːzi/", example: "Practice makes difficult tasks easy." },
  "eat": { meaning: "먹다, 식사하다", pos: "v.", phonetic: "/iːt/", example: "Eat balanced and nutritious meals." },
  "eating out": { meaning: "외식", pos: "n.", phonetic: "/ˌiːtɪŋ ˈaʊt/", example: "We enjoy eating out at Italian restaurants on weekends." },
  "echo": { meaning: "메아리치다; 메아리, 울림", pos: "v./n.", phonetic: "/ˈekoʊ/", example: "Her voice echoed through the canyon." },
  "eco-lodge": { meaning: "친환경 숙소, 에코 로지", pos: "n.", phonetic: "/ˈiːkoʊ lɑːdʒ/", example: "Stay in a sustainable solar-powered eco-lodge." },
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
  "egg roll": { meaning: "에그 롤, 춘권", pos: "n.", phonetic: "/ˈeɡ roʊl/", example: "Dip crispy egg rolls in sweet chili sauce." },
  "egg tart": { meaning: "에그 타르트", pos: "n.", phonetic: "/ˈeɡ tɑːrt/", example: "Taste warm Portuguese custard egg tarts." },
  "elaborate": { meaning: "정교한; 상술하다", pos: "a./v.", phonetic: "/ɪˈlæbərət/", example: "Elaborate on your hypothesis." },
  "elect": { meaning: "선출하다; 당선된", pos: "v./a.", phonetic: "/ɪˈlekt/", example: "Elect the class president." },
  "electric": { meaning: "전기의, 전자의", pos: "a.", phonetic: "/ɪˈlektrɪk/", example: "Ride an electric bicycle." },
  "electric blanket": { meaning: "전기 담요", pos: "n.", phonetic: "/ɪˈlektrɪk ˈblæŋkɪt/", example: "Turn on the electric blanket on cold winter nights." },
  "electric kettle": { meaning: "전기 포트, 전기 주전자", pos: "n.", phonetic: "/ɪˈlektrɪk ˈketl/", example: "Boil water quickly using the hotel electric kettle." },
  "electric scooter": { meaning: "전동 킥보드", pos: "n.", phonetic: "/ɪˈlektrɪk ˈskuːtər/", example: "Rent a shared electric scooter to commute across downtown." },
  "electric vehicle": { meaning: "전기차", pos: "n.", phonetic: "/ɪˌlektrɪk ˈviːəkl/", example: "Charge the electric vehicle at the expressway station." },
  "electronic ticket": { meaning: "전자 항공권, E-티켓", pos: "n.", phonetic: "/ɪˌlekˈtrɑːnɪk ˈtɪkɪt/", example: "Store your electronic ticket barcode on your phone." },
  "elegant": { meaning: "우아한, 품격 있는", pos: "a.", phonetic: "/ˈelɪɡənt/", example: "An elegant and concise math solution." },
  "element": { meaning: "요소, 성분, 원소", pos: "n.", phonetic: "/ˈelɪmənt/", example: "Practice is an essential element of mastery." },
  "elementary": { meaning: "초보의, 기초의, 초등학교의", pos: "a.", phonetic: "/ˌelɪˈmentri/", example: "Elementary English principles." },
  "elephant": { meaning: "코끼리", pos: "n.", phonetic: "/ˈelɪfənt/", example: "Elephants have long trunks." },
  "eliminate": { meaning: "제거하다, 없애다", pos: "v.", phonetic: "/ɪˈlɪmɪneɪt/", example: "Eliminate distractions while studying." },
  "embarrass": { meaning: "당황하게 하다", pos: "v.", phonetic: "/ɪmˈbærəs/", example: "Don't be embarrassed by mispronouncing words." },
  "embassy": { meaning: "대사관", pos: "n.", phonetic: "/ˈembəsi/", example: "Contact your national embassy if you lose your passport." },
  "embrace": { meaning: "껴안다, 받아들이다, 포용하다", pos: "v.", phonetic: "/ɪmˈbreɪs/", example: "Embrace diversity in society." },
  "emerge": { meaning: "나타나다, 부상하다", pos: "v.", phonetic: "/ɪˈmɜːrdʒ/", example: "New technologies emerge daily." },
  "emergency": { meaning: "비상사태, 응급", pos: "n.", phonetic: "/iˈmɜːrdʒənsi/", example: "Call 119 in an emergency." },
  "emergency exit": { meaning: "비상구", pos: "n.", phonetic: "/ɪˈmɜːrdʒənsi ˈeɡzɪt/", example: "Locate the nearest airplane emergency exit row." },
  "emergency kit": { meaning: "비상 구급함", pos: "n.", phonetic: "/ɪˈmɜːrdʒənsi kɪt/", example: "Keep an emergency kit with bandages and flashlight." },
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
  "energy bar": { meaning: "에너지 바", pos: "n.", phonetic: "/ˈenərdʒi bɑːr/", example: "Eat a granola energy bar while mountain trekking." },
  "energy drink": { meaning: "에너지 음료", pos: "n.", phonetic: "/ˈenərdʒi drɪŋk/", example: "Drink an energy drink to stay alert while driving." },
  "enforce": { meaning: "집행하다, 강제하다", pos: "v.", phonetic: "/ɪnˈfɔːrs/", example: "Enforce traffic safety laws." },
  "engage": { meaning: "참여하다, 끌어들이다, 약혼하다", pos: "v.", phonetic: "/ɪnˈɡeɪdʒ/", example: "Engage actively in class discussions." },
  "engine": { meaning: "엔진, 기관, 동력기", pos: "n.", phonetic: "/ˈendʒɪn/", example: "Start the car engine smoothly." },
  "english breakfast": { meaning: "잉글리시 브렉퍼스트(영국식 조식)", pos: "n.", phonetic: "/ˈɪŋɡlɪʃ ˈbrekfəst/", example: "A full English breakfast comes with sausage, beans, and toast." },
  "enhance": { meaning: "향상시키다, 높이다", pos: "v.", phonetic: "/ɪnˈhæns/", example: "Quizzes enhance vocabulary recall speed." },
  "enjoy": { meaning: "즐기다, 누리다", pos: "v.", phonetic: "/ɪnˈdʒɔɪ/", example: "Enjoy learning English every single day." },
  "enlighten": { meaning: "계몽하다, 이해시키다", pos: "v.", phonetic: "/ɪnˈlaɪtn/", example: "Great books enlighten the human mind." },
  "enormous": { meaning: "거대한, 막대한", pos: "a.", phonetic: "/ɪˈnɔːrməs/", example: "An enormous amount of information." },
  "en-suite bathroom": { meaning: "방 안의 전용 욕실", pos: "n.", phonetic: "/ˌɑːn ˈswiːt ˈbæθruːm/", example: "The master bedroom features an en-suite bathroom." },
  "ensure": { meaning: "보장하다, 확실하게 하다", pos: "v.", phonetic: "/ɪnˈʃʊr/", example: "Ensure that all answers are filled." },
  "enterprise": { meaning: "기업, 진취성, 기획", pos: "n.", phonetic: "/ˈentərpraɪz/", example: "Innovative green tech enterprise." },
  "entertain": { meaning: "즐겁게 하다, 대접하다", pos: "v.", phonetic: "/ˌentərˈteɪn/", example: "The movie entertained the whole family." },
  "enthusiasm": { meaning: "열정, 열의, 열광", pos: "n.", phonetic: "/ɪnˈθuːziæzəm/", example: "Learn English with genuine enthusiasm." },
  "entire": { meaning: "전체의, 온전한", pos: "a.", phonetic: "/ɪnˈtaɪər/", example: "Read the entire chapter." },
  "entry visa": { meaning: "입국 비자", pos: "n.", phonetic: "/ˈentri ˈviːzə/", example: "Apply for a tourist entry visa before traveling abroad." },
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
  "escalator": { meaning: "에스컬레이터", pos: "n.", phonetic: "/ˈeskəleɪtər/", example: "Stand to the right side on the subway escalator." },
  "escape": { meaning: "탈출하다, 벗어나다; 탈출", pos: "v./n.", phonetic: "/ɪˈskeɪp/", example: "Escape from daily routine." },
  "espresso": { meaning: "에스프레소", pos: "n.", phonetic: "/eˈspresoʊ/", example: "Sip a strong double shot espresso after dinner." },
  "espresso machine": { meaning: "에스프레소 머신", pos: "n.", phonetic: "/eˈspresoʊ məˈʃiːn/", example: "Steam milk using the cafe espresso machine." },
  "essence": { meaning: "본질, 정수, 진수", pos: "n.", phonetic: "/ˈesns/", example: "Curiosity is the essence of science." },
  "essential": { meaning: "필수적인, 본질적인; 핵심", pos: "a./n.", phonetic: "/ɪˈsenʃl/", example: "Vocabulary is essential for reading comprehension." },
  "establish": { meaning: "설립하다, 확립하다", pos: "v.", phonetic: "/ɪˈstæblɪʃ/", example: "Establish good study habits early." },
  "estimate": { meaning: "추정하다, 평가하다; 견적", pos: "v./n.", phonetic: "/ˈestɪmeɪt/", example: "Estimate the time required." },
  "ethical": { meaning: "윤리적인, 도덕적인", pos: "a.", phonetic: "/ˈeθɪkl/", example: "Make ethical decisions in business." },
  "etiquette": { meaning: "예의범절, 에티켓", pos: "n.", phonetic: "/ˈetɪket/", example: "Follow polite digital chat etiquette." },
  "evaluate": { meaning: "평가하다, 감정하다", pos: "v.", phonetic: "/ɪˈvæljueɪt/", example: "Evaluate your study progress weekly." },
  "evening": { meaning: "저녁, 밤", pos: "n.", phonetic: "/ˈiːvnɪŋ/", example: "Rest peacefully in the evening." },
  "evening basket": { meaning: "evening basket (일상·여행 표현)", pos: "n.", phonetic: "/evening basket/", example: "Enjoy the wonderful evening basket during your trip." },
  "evening booth": { meaning: "evening booth (일상·여행 표현)", pos: "n.", phonetic: "/evening booth/", example: "Enjoy the wonderful evening booth during your trip." },
  "evening breeze": { meaning: "저녁 미풍", pos: "n.", phonetic: "/evening breeze/", example: "Enjoy the wonderful evening breeze during your trip." },
  "evening buffet": { meaning: "evening buffet (일상·여행 표현)", pos: "n.", phonetic: "/evening buffet/", example: "Enjoy the wonderful evening buffet during your trip." },
  "evening cafe": { meaning: "evening cafe (일상·여행 표현)", pos: "n.", phonetic: "/evening cafe/", example: "Enjoy the wonderful evening cafe during your trip." },
  "evening card": { meaning: "evening card (일상·여행 표현)", pos: "n.", phonetic: "/evening card/", example: "Enjoy the wonderful evening card during your trip." },
  "evening corner": { meaning: "evening corner (일상·여행 표현)", pos: "n.", phonetic: "/evening corner/", example: "Enjoy the wonderful evening corner during your trip." },
  "evening counter": { meaning: "evening counter (일상·여행 표현)", pos: "n.", phonetic: "/evening counter/", example: "Enjoy the wonderful evening counter during your trip." },
  "evening deck": { meaning: "evening deck (일상·여행 표현)", pos: "n.", phonetic: "/evening deck/", example: "Enjoy the wonderful evening deck during your trip." },
  "evening express": { meaning: "evening express (일상·여행 표현)", pos: "n.", phonetic: "/evening express/", example: "Enjoy the wonderful evening express during your trip." },
  "evening fare": { meaning: "evening fare (일상·여행 표현)", pos: "n.", phonetic: "/evening fare/", example: "Enjoy the wonderful evening fare during your trip." },
  "evening guide": { meaning: "evening guide (일상·여행 표현)", pos: "n.", phonetic: "/evening guide/", example: "Enjoy the wonderful evening guide during your trip." },
  "evening kiosk": { meaning: "evening kiosk (일상·여행 표현)", pos: "n.", phonetic: "/evening kiosk/", example: "Enjoy the wonderful evening kiosk during your trip." },
  "evening line": { meaning: "evening line (일상·여행 표현)", pos: "n.", phonetic: "/evening line/", example: "Enjoy the wonderful evening line during your trip." },
  "evening lounge": { meaning: "evening lounge (일상·여행 표현)", pos: "n.", phonetic: "/evening lounge/", example: "Enjoy the wonderful evening lounge during your trip." },
  "evening market": { meaning: "evening market (일상·여행 표현)", pos: "n.", phonetic: "/evening market/", example: "Enjoy the wonderful evening market during your trip." },
  "evening pass": { meaning: "evening pass (일상·여행 표현)", pos: "n.", phonetic: "/evening pass/", example: "Enjoy the wonderful evening pass during your trip." },
  "evening platter": { meaning: "evening platter (일상·여행 표현)", pos: "n.", phonetic: "/evening platter/", example: "Enjoy the wonderful evening platter during your trip." },
  "evening room": { meaning: "evening room (일상·여행 표현)", pos: "n.", phonetic: "/evening room/", example: "Enjoy the wonderful evening room during your trip." },
  "evening shuttle": { meaning: "evening shuttle (일상·여행 표현)", pos: "n.", phonetic: "/evening shuttle/", example: "Enjoy the wonderful evening shuttle during your trip." },
  "evening special": { meaning: "evening special (일상·여행 표현)", pos: "n.", phonetic: "/evening special/", example: "Enjoy the wonderful evening special during your trip." },
  "evening spot": { meaning: "evening spot (일상·여행 표현)", pos: "n.", phonetic: "/evening spot/", example: "Enjoy the wonderful evening spot during your trip." },
  "evening station": { meaning: "evening station (일상·여행 표현)", pos: "n.", phonetic: "/evening station/", example: "Enjoy the wonderful evening station during your trip." },
  "evening suite": { meaning: "evening suite (일상·여행 표현)", pos: "n.", phonetic: "/evening suite/", example: "Enjoy the wonderful evening suite during your trip." },
  "evening table": { meaning: "evening table (일상·여행 표현)", pos: "n.", phonetic: "/evening table/", example: "Enjoy the wonderful evening table during your trip." },
  "evening ticket": { meaning: "evening ticket (일상·여행 표현)", pos: "n.", phonetic: "/evening ticket/", example: "Enjoy the wonderful evening ticket during your trip." },
  "evening tour": { meaning: "evening tour (일상·여행 표현)", pos: "n.", phonetic: "/evening tour/", example: "Enjoy the wonderful evening tour during your trip." },
  "evening trail": { meaning: "evening trail (일상·여행 표현)", pos: "n.", phonetic: "/evening trail/", example: "Enjoy the wonderful evening trail during your trip." },
  "evening view": { meaning: "evening view (일상·여행 표현)", pos: "n.", phonetic: "/evening view/", example: "Enjoy the wonderful evening view during your trip." },
  "evening walk": { meaning: "evening walk (일상·여행 표현)", pos: "n.", phonetic: "/evening walk/", example: "Enjoy the wonderful evening walk during your trip." },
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
  "exchange rate": { meaning: "환율", pos: "n.", phonetic: "/ɪksˈtʃeɪndʒ reɪt/", example: "Check today's currency exchange rate online." },
  "excite": { meaning: "흥분시키다, 자극하다", pos: "v.", phonetic: "/ɪkˈsaɪt/", example: "Exciting science experiments." },
  "exclude": { meaning: "제외하다, 배제하다", pos: "v.", phonetic: "/ɪkˈskluːd/", example: "Exclude irrelevant options." },
  "excursion": { meaning: "소풍, 짧은 단체 여행", pos: "n.", phonetic: "/ɪkˈskɜːrʒn/", example: "Book a boat excursion to watch dolphins." },
  "exemplary": { meaning: "모범적인, 본보기가 되는", pos: "a.", phonetic: "/ɪɡˈzempləri/", example: "An exemplary student role model." },
  "exercise": { meaning: "운동, 연습; 운동하다", pos: "n./v.", phonetic: "/ˈeksərsaɪz/", example: "Regular exercise improves health." },
  "exhaust": { meaning: "기진맥진하게 만들다, 고갈시키다; 배기가스", pos: "v./n.", phonetic: "/ɪɡˈzɔːst/", example: "After studying, she felt exhausted." },
  "exhausted": { meaning: "지친, 녹초가 된", pos: "a.", phonetic: "/ɪɡˈzɔːstɪd/", example: "We felt exhausted after a 12-hour walking tour." },
  "exhibit": { meaning: "전시하다; 전시회", pos: "v./n.", phonetic: "/ɪɡˈzɪbɪt/", example: "The gallery exhibits modern paintings." },
  "exist": { meaning: "존재하다, 실재하다", pos: "v.", phonetic: "/ɪɡˈzɪst/", example: "Life may exist on other planets." },
  "exit door": { meaning: "출구 문", pos: "n.", phonetic: "/ˈeɡzɪt dɔːr/", example: "Push the exit door gently to step outside." },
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
  "express bus": { meaning: "고속버스", pos: "n.", phonetic: "/ɪkˈspres bʌs/", example: "Take the direct express bus to the seaside." },
  "express train": { meaning: "급행열차", pos: "n.", phonetic: "/ɪkˈspres treɪn/", example: "The express train reaches the airport in 30 minutes." },
  "expressive": { meaning: "표현력이 풍부한", pos: "a.", phonetic: "/ɪkˈspresɪv/", example: "Use expressive and vivid adjectives." },
  "exquisite": { meaning: "매우 아름다운, 정교한", pos: "a.", phonetic: "/ɪkˈskwɪzɪt/", example: "An exquisite traditional ceramic vase." },
  "extend": { meaning: "연장하다, 확대하다", pos: "v.", phonetic: "/ɪkˈstend/", example: "Extend the deadline by one week." },
  "extensive": { meaning: "광범위한, 대규모의", pos: "a.", phonetic: "/ɪkˈstensɪv/", example: "Extensive research was conducted." },
  "extent": { meaning: "정도, 범위", pos: "n.", phonetic: "/ɪkˈstent/", example: "To a great extent, I agree with you." },
  "external": { meaning: "외부의, 외면의", pos: "a.", phonetic: "/ɪkˈstɜːrnl/", example: "External factors affect performance." },
  "extra bed": { meaning: "간이침대, 엑스트라 베드", pos: "n.", phonetic: "/ˈekstrə bed/", example: "Request an extra bed for the triple room." },
  "extraordinary": { meaning: "비범한, 놀라운", pos: "a.", phonetic: "/ɪkˈstrɔːrdəneri/", example: "She has extraordinary talent." },
  "extreme": { meaning: "극도의, 극단적인", pos: "a.", phonetic: "/ɪkˈstriːm/", example: "Avoid extreme temperatures." },
  "eye": { meaning: "눈, 시력, 안목", pos: "n.", phonetic: "/aɪ/", example: "Rest your eyes after reading." },
  "eye mask": { meaning: "수면 안대, 아이마스크", pos: "n.", phonetic: "/ˈaɪ mæsk/", example: "Wear a silk eye mask to sleep comfortably." },
  "eyebrow pencil": { meaning: "아이브로우 펜슬, 눈썹 펜슬", pos: "n.", phonetic: "/ˈaɪbraʊ ˈpensl/", example: "Shape your brows using an eyebrow pencil." },
  "eyeliner": { meaning: "아이라이너", pos: "n.", phonetic: "/ˈaɪlaɪnər/", example: "Apply waterproof liquid eyeliner before the party." },
  "fabric": { meaning: "직물, 천, 구조", pos: "n.", phonetic: "/ˈfæbrɪk/", example: "Cotton is a comfortable fabric." },
  "fabulous": { meaning: "멋진, 엄청난, 기막힌", pos: "a.", phonetic: "/ˈfæbjələs/", example: "You did a fabulous job on the quiz!" },
  "face": { meaning: "얼굴, 표면; 직면하다", pos: "n./v.", phonetic: "/feɪs/", example: "A warm smile on her face." },
  "facial cleanser": { meaning: "클렌징 폼, 세안제", pos: "n.", phonetic: "/ˈfeɪʃl ˈklenzər/", example: "Wash off makeup with gentle facial cleanser." },
  "facial cream": { meaning: "수분 크림, 영양 크림", pos: "n.", phonetic: "/ˈfeɪʃl kriːm/", example: "Apply hydrating facial cream before sleeping." },
  "facial mask": { meaning: "마스크팩", pos: "n.", phonetic: "/ˈfeɪʃl mæsk/", example: "Put on a soothing green tea facial mask." },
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
  "family suite": { meaning: "패밀리 스위트룸", pos: "n.", phonetic: "/ˈfæməli swiːt/", example: "The family suite has two separate bedrooms." },
  "famine": { meaning: "기근, 기아", pos: "n.", phonetic: "/ˈfæmɪn/", example: "Send aid to famine-struck regions." },
  "famous": { meaning: "유명한, 잘 알려진", pos: "a.", phonetic: "/ˈfeɪməs/", example: "A world-famous scientist." },
  "fan": { meaning: "팬, 부채, 선풍기", pos: "n.", phonetic: "/fæn/", example: "A loyal fan of soccer." },
  "fare box": { meaning: "요금함", pos: "n.", phonetic: "/ˈfer bɑːks/", example: "Drop exact change into the bus fare box." },
  "farm": { meaning: "농장; 농사짓다", pos: "n./v.", phonetic: "/fɑːrm/", example: "Grow fresh apples on the farm." },
  "farm-to-table": { meaning: "산지 직송의, 신선한", pos: "a.", phonetic: "/ˌfɑːrm tə ˈteɪbl/", example: "Dine at a cozy farm-to-table organic bistro." },
  "fascinate": { meaning: "매혹하다, 사로잡다", pos: "v.", phonetic: "/ˈfæsɪneɪt/", example: "Astronomy fascinates curious young minds." },
  "fashion": { meaning: "유행, 패션, 방식", pos: "n.", phonetic: "/ˈfæʃn/", example: "Study in an orderly fashion." },
  "fast": { meaning: "빠른; 빨리, 단식하다", pos: "a./ad.", phonetic: "/fæst/", example: "He runs very fast." },
  "fast food": { meaning: "패스트푸드", pos: "n.", phonetic: "/ˌfæst ˈfuːd/", example: "Grab a quick bite at the fast food counter." },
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
  "ferry terminal": { meaning: "여객선 터미널", pos: "n.", phonetic: "/ˈferi ˈtɜːrmɪnl/", example: "Board the island ferry at the central ferry terminal." },
  "fertile": { meaning: "비옥한, 기름진, 번식력 있는", pos: "a.", phonetic: "/ˈfɜːrtl/", example: "Fertile land produces abundant crops." },
  "festival": { meaning: "축제, 축전", pos: "n.", phonetic: "/ˈfestɪvl/", example: "Enjoy the high school cultural festival." },
  "festive": { meaning: "축제의, 축제 분위기의", pos: "a.", phonetic: "/ˈfestɪv/", example: "A cheerful and festive holiday mood." },
  "feta cheese": { meaning: "페타 치즈", pos: "n.", phonetic: "/ˈfetə tʃiːz/", example: "Crumble salty Greek feta cheese over tomatoes." },
  "fettuccine": { meaning: "페투치니 파스타", pos: "n.", phonetic: "/ˌfetʊˈtʃiːni/", example: "Order creamy fettuccine Alfredo with mushrooms." },
  "few": { meaning: "거의 없는, 소수의", pos: "a./pron.", phonetic: "/fjuː/", example: "A few students raised their hands." },
  "fiction": { meaning: "소설, 허구", pos: "n.", phonetic: "/ˈfɪkʃn/", example: "Distinguish between fiction and reality." },
  "fidelity": { meaning: "충실함, 충성, 정확도", pos: "n.", phonetic: "/fɪˈdeləti/", example: "High-fidelity audio pronunciation." },
  "fierce": { meaning: "사나운, 격렬한, 맹렬한", pos: "a.", phonetic: "/fɪrs/", example: "Fierce academic competition." },
  "figure": { meaning: "인물, 숫자, 모습; 이해하다", pos: "n./v.", phonetic: "/ˈfɪɡjər/", example: "Figure out the correct solution." },
  "file": { meaning: "파일, 서류철; 파일에 보관하다", pos: "n./v.", phonetic: "/faɪl/", example: "Save the document as a new file." },
  "finance": { meaning: "재정, 금융; 자금을 조달하다", pos: "n./v.", phonetic: "/ˈfaɪnæns/", example: "Manage personal finances wisely." },
  "find": { meaning: "찾다, 발견하다, 깨닫다", pos: "v.", phonetic: "/faɪnd/", example: "Find the correct definition in the dictionary." },
  "fine": { meaning: "좋은, 맑은, 괜찮은; 벌금", pos: "a./n.", phonetic: "/faɪn/", example: "The weather is very fine today." },
  "fine dining": { meaning: "파인 다이닝, 고급 정찬", pos: "n.", phonetic: "/ˌfaɪn ˈdaɪnɪŋ/", example: "Celebrate promotions with fine dining cuisine." },
  "finger": { meaning: "손가락", pos: "n.", phonetic: "/ˈfɪŋɡər/", example: "Type words with nimble fingers." },
  "finger food": { meaning: "핑거푸드, 손으로 먹는 안주", pos: "n.", phonetic: "/ˈfɪŋɡər fuːd/", example: "Serve mini quiches as cocktail party finger food." },
  "finish": { meaning: "끝내다, 마치다; 마무리", pos: "v./n.", phonetic: "/ˈfɪnɪʃ/", example: "Finish your homework on time." },
  "fire": { meaning: "불, 화재; 해고하다, 발사하다", pos: "n./v.", phonetic: "/ˈfaɪər/", example: "Firefighters put out the dangerous fire." },
  "firm": { meaning: "단단한, 확고한; 회사", pos: "a./n.", phonetic: "/fɜːrm/", example: "Maintain a firm resolution." },
  "first aid": { meaning: "응급처치, 구급", pos: "n.", phonetic: "/ˌfɜːrst ˈeɪd/", example: "Learn basic first aid and CPR skills." },
  "first class": { meaning: "일등석", pos: "n.", phonetic: "/ˌfɜːrst ˈklæs/", example: "Fly first class with lie-flat sleeper seats." },
  "fish": { meaning: "물고기, 생선; 낚시하다", pos: "n./v.", phonetic: "/fɪʃ/", example: "Colorful fish swim in the ocean." },
  "fitness center": { meaning: "피트니스 센터, 헬스장", pos: "n.", phonetic: "/ˈfɪtnəs ˈsentər/", example: "Work out in the 24-hour hotel fitness center." },
  "fitting room": { meaning: "탈의실, 피팅룸", pos: "n.", phonetic: "/ˈfɪtɪŋ ruːm/", example: "Take shirts into the fitting room to check sizing." },
  "flash drive": { meaning: "USB 메모리, 플래시 드라이브", pos: "n.", phonetic: "/ˈflæʃ draɪv/", example: "Save presentation slides onto a USB flash drive." },
  "flashlight": { meaning: "손전등", pos: "n.", phonetic: "/ˈflæʃlaɪt/", example: "Turn on the LED flashlight inside dark caves." },
  "flat white": { meaning: "플랫 화이트 커피", pos: "n.", phonetic: "/ˌflæt ˈwaɪt/", example: "Order an Australian style velvet flat white." },
  "flatbread": { meaning: "플랫브레드, 납작빵", pos: "n.", phonetic: "/ˈflætbred/", example: "Bake garlic flatbread in a brick wood oven." },
  "flea market": { meaning: "벼룩시장, 플리마켓", pos: "n.", phonetic: "/ˈfliː mɑːrkɪt/", example: "Hunt for vintage jewelry at the weekend flea market." },
  "flexible": { meaning: "유연한, 융통성 있는", pos: "a.", phonetic: "/ˈfleksəbl/", example: "Keep a flexible study mindset." },
  "flight attendant": { meaning: "항공 승무원", pos: "n.", phonetic: "/ˈflaɪt əˌtendənt/", example: "The friendly flight attendant served orange juice." },
  "flight basket": { meaning: "flight basket (일상·여행 표현)", pos: "n.", phonetic: "/flight basket/", example: "Enjoy the wonderful flight basket during your trip." },
  "flight booth": { meaning: "flight booth (일상·여행 표현)", pos: "n.", phonetic: "/flight booth/", example: "Enjoy the wonderful flight booth during your trip." },
  "flight breeze": { meaning: "flight breeze (일상·여행 표현)", pos: "n.", phonetic: "/flight breeze/", example: "Enjoy the wonderful flight breeze during your trip." },
  "flight buffet": { meaning: "flight buffet (일상·여행 표현)", pos: "n.", phonetic: "/flight buffet/", example: "Enjoy the wonderful flight buffet during your trip." },
  "flight cafe": { meaning: "flight cafe (일상·여행 표현)", pos: "n.", phonetic: "/flight cafe/", example: "Enjoy the wonderful flight cafe during your trip." },
  "flight card": { meaning: "flight card (일상·여행 표현)", pos: "n.", phonetic: "/flight card/", example: "Enjoy the wonderful flight card during your trip." },
  "flight corner": { meaning: "flight corner (일상·여행 표현)", pos: "n.", phonetic: "/flight corner/", example: "Enjoy the wonderful flight corner during your trip." },
  "flight counter": { meaning: "flight counter (일상·여행 표현)", pos: "n.", phonetic: "/flight counter/", example: "Enjoy the wonderful flight counter during your trip." },
  "flight deck": { meaning: "flight deck (일상·여행 표현)", pos: "n.", phonetic: "/flight deck/", example: "Enjoy the wonderful flight deck during your trip." },
  "flight delay": { meaning: "항공편 지연", pos: "n.", phonetic: "/ˈflaɪt dɪˌleɪ/", example: "Bad weather caused a two-hour flight delay." },
  "flight express": { meaning: "flight express (일상·여행 표현)", pos: "n.", phonetic: "/flight express/", example: "Enjoy the wonderful flight express during your trip." },
  "flight fare": { meaning: "flight fare (일상·여행 표현)", pos: "n.", phonetic: "/flight fare/", example: "Enjoy the wonderful flight fare during your trip." },
  "flight guide": { meaning: "flight guide (일상·여행 표현)", pos: "n.", phonetic: "/flight guide/", example: "Enjoy the wonderful flight guide during your trip." },
  "flight kiosk": { meaning: "flight kiosk (일상·여행 표현)", pos: "n.", phonetic: "/flight kiosk/", example: "Enjoy the wonderful flight kiosk during your trip." },
  "flight line": { meaning: "flight line (일상·여행 표현)", pos: "n.", phonetic: "/flight line/", example: "Enjoy the wonderful flight line during your trip." },
  "flight lounge": { meaning: "flight lounge (일상·여행 표현)", pos: "n.", phonetic: "/flight lounge/", example: "Enjoy the wonderful flight lounge during your trip." },
  "flight market": { meaning: "flight market (일상·여행 표현)", pos: "n.", phonetic: "/flight market/", example: "Enjoy the wonderful flight market during your trip." },
  "flight pass": { meaning: "flight pass (일상·여행 표현)", pos: "n.", phonetic: "/flight pass/", example: "Enjoy the wonderful flight pass during your trip." },
  "flight platter": { meaning: "flight platter (일상·여행 표현)", pos: "n.", phonetic: "/flight platter/", example: "Enjoy the wonderful flight platter during your trip." },
  "flight room": { meaning: "flight room (일상·여행 표현)", pos: "n.", phonetic: "/flight room/", example: "Enjoy the wonderful flight room during your trip." },
  "flight shuttle": { meaning: "flight shuttle (일상·여행 표현)", pos: "n.", phonetic: "/flight shuttle/", example: "Enjoy the wonderful flight shuttle during your trip." },
  "flight special": { meaning: "flight special (일상·여행 표현)", pos: "n.", phonetic: "/flight special/", example: "Enjoy the wonderful flight special during your trip." },
  "flight spot": { meaning: "flight spot (일상·여행 표현)", pos: "n.", phonetic: "/flight spot/", example: "Enjoy the wonderful flight spot during your trip." },
  "flight station": { meaning: "flight station (일상·여행 표현)", pos: "n.", phonetic: "/flight station/", example: "Enjoy the wonderful flight station during your trip." },
  "flight status": { meaning: "항공편 운항 현황", pos: "n.", phonetic: "/ˈflaɪt ˈsteɪtəs/", example: "Check live flight status on the airport screens." },
  "flight suite": { meaning: "flight suite (일상·여행 표현)", pos: "n.", phonetic: "/flight suite/", example: "Enjoy the wonderful flight suite during your trip." },
  "flight table": { meaning: "flight table (일상·여행 표현)", pos: "n.", phonetic: "/flight table/", example: "Enjoy the wonderful flight table during your trip." },
  "flight ticket": { meaning: "비행기 표, 항공권", pos: "n.", phonetic: "/flight ticket/", example: "Enjoy the wonderful flight ticket during your trip." },
  "flight tour": { meaning: "flight tour (일상·여행 표현)", pos: "n.", phonetic: "/flight tour/", example: "Enjoy the wonderful flight tour during your trip." },
  "flight trail": { meaning: "flight trail (일상·여행 표현)", pos: "n.", phonetic: "/flight trail/", example: "Enjoy the wonderful flight trail during your trip." },
  "flight view": { meaning: "flight view (일상·여행 표현)", pos: "n.", phonetic: "/flight view/", example: "Enjoy the wonderful flight view during your trip." },
  "flight walk": { meaning: "flight walk (일상·여행 표현)", pos: "n.", phonetic: "/flight walk/", example: "Enjoy the wonderful flight walk during your trip." },
  "flip-flops": { meaning: "조리, 플립플롭 슬리퍼", pos: "n.", phonetic: "/ˈflɪpflɑːps/", example: "Slip on rubber flip-flops for a walk along the sand." },
  "floor": { meaning: "바닥, 층", pos: "n.", phonetic: "/flɔːr/", example: "Our classroom is on the third floor." },
  "floral dress": { meaning: "꽃무늬 원피스", pos: "n.", phonetic: "/ˈflɔːrəl dres/", example: "Wear a breezy floral dress for resort vacation." },
  "floss": { meaning: "치실질을 하다; 치실", pos: "v./n.", phonetic: "/flɔːs/", example: "Remember to brush and floss your teeth." },
  "flourish": { meaning: "번영하다, 번창하다", pos: "v.", phonetic: "/ˈflɜːrɪʃ/", example: "Arts and sciences flourish in peaceful eras." },
  "flower": { meaning: "꽃; 꽃피다", pos: "n./v.", phonetic: "/ˈflaʊər/", example: "Bright yellow sunflowers." },
  "fluent": { meaning: "유창한, 능숙한", pos: "a.", phonetic: "/ˈfluːənt/", example: "Become fluent in spoken English." },
  "fluffy pancake": { meaning: "수플레 팬케이크, 푹신한 팬케이크", pos: "n.", phonetic: "/ˈflʌfi ˈpænkeɪk/", example: "Drizzle sweet maple syrup over warm fluffy pancakes." },
  "fly": { meaning: "날다, 비행하다; 파리", pos: "v./n.", phonetic: "/flaɪ/", example: "Birds fly high in the blue sky." },
  "foam roller": { meaning: "폼롤러(스트레칭 기구)", pos: "n.", phonetic: "/ˈfoʊm ˈroʊlər/", example: "Roll tight back muscles on a foam roller." },
  "focus": { meaning: "집중하다; 초점, 중심", pos: "v./n.", phonetic: "/ˈfoʊkəs/", example: "Focus your attention during class." },
  "food": { meaning: "음식, 식품, 식량", pos: "n.", phonetic: "/fuːd/", example: "Korean food is delicious and healthy." },
  "food court": { meaning: "푸드코트", pos: "n.", phonetic: "/ˈfuːd kɔːrt/", example: "Meet friends at the shopping mall food court." },
  "food delivery": { meaning: "음식 배달", pos: "n.", phonetic: "/ˈfuːd dɪˈlɪvəri/", example: "Order late night food delivery via mobile app." },
  "food truck": { meaning: "푸드 트럭", pos: "n.", phonetic: "/ˈfuːd trʌk/", example: "Buy gourmet tacos from a street food truck." },
  "foot": { meaning: "발, 피트(길이 단위)", pos: "n.", phonetic: "/fʊt/", example: "Walk on foot to get exercise." },
  "footwear": { meaning: "신발류", pos: "n.", phonetic: "/ˈfʊtwer/", example: "Wear durable trekking footwear on rocky trails." },
  "forbid": { meaning: "금지하다, 못하게 하다", pos: "v.", phonetic: "/fərˈbɪd/", example: "Rules forbid cheating on exams." },
  "forecast": { meaning: "예보하다, 예측하다; 예보", pos: "v./n.", phonetic: "/ˈfɔːrkæst/", example: "The weather forecast predicts sunshine." },
  "foreign": { meaning: "외국의, 이질적인", pos: "a.", phonetic: "/ˈfɔːrən/", example: "Learn foreign languages and cultures." },
  "foreign exchange": { meaning: "외환, 환전", pos: "n.", phonetic: "/ˌfɔːrən ɪksˈtʃeɪndʒ/", example: "Exchange Euros to dollars at the foreign exchange booth." },
  "forest": { meaning: "숲, 삼림", pos: "n.", phonetic: "/ˈfɔːrɪst/", example: "Take a walk in the green forest." },
  "forget": { meaning: "잊다, 깜빡하다, 망각하다", pos: "v.", phonetic: "/fərˈɡet/", example: "Never forget where you started." },
  "forgive": { meaning: "용서하다", pos: "v.", phonetic: "/fərˈɡɪv/", example: "Forgive those who make honest mistakes." },
  "fork": { meaning: "포크, 갈림길", pos: "n.", phonetic: "/fɔːrk/", example: "Eat spaghetti with a fork." },
  "fork and knife": { meaning: "포크와 나이프", pos: "n.", phonetic: "/ˈfɔːrk ən ˈnaɪf/", example: "Eat steak properly using a fork and knife." },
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
  "french fries": { meaning: "감자튀김", pos: "n.", phonetic: "/ˌfrentʃ ˈfraɪz/", example: "Order crispy salted french fries with your burger." },
  "french toast": { meaning: "프렌치토스트", pos: "n.", phonetic: "/ˌfrentʃ ˈtoʊst/", example: "Top golden french toast with berries and butter." },
  "frequency": { meaning: "빈도, 빈번함, 주파수", pos: "n.", phonetic: "/ˈfriːkwənsi/", example: "Sort extracted words by frequency of appearance." },
  "frequent": { meaning: "빈번한, 잦은; 자주 가다", pos: "a./v.", phonetic: "/ˈfriːkwənt/", example: "Frequent review builds permanent memory." },
  "fresh": { meaning: "신선한, 새로운, 상쾌한", pos: "a.", phonetic: "/freʃ/", example: "Breathe fresh mountain air." },
  "fresh beef": { meaning: "fresh beef 요리", pos: "n.", phonetic: "/fresh beef/", example: "Order delicious fresh beef at the restaurant." },
  "fresh bread": { meaning: "fresh bread 요리", pos: "n.", phonetic: "/fresh bread/", example: "Order delicious fresh bread at the restaurant." },
  "fresh burger": { meaning: "fresh burger 요리", pos: "n.", phonetic: "/fresh burger/", example: "Order delicious fresh burger at the restaurant." },
  "fresh chicken": { meaning: "fresh chicken 요리", pos: "n.", phonetic: "/fresh chicken/", example: "Order delicious fresh chicken at the restaurant." },
  "fresh crepe": { meaning: "fresh crepe 요리", pos: "n.", phonetic: "/fresh crepe/", example: "Order delicious fresh crepe at the restaurant." },
  "fresh curry": { meaning: "fresh curry 요리", pos: "n.", phonetic: "/fresh curry/", example: "Order delicious fresh curry at the restaurant." },
  "fresh noodle": { meaning: "fresh noodle 요리", pos: "n.", phonetic: "/fresh noodle/", example: "Order delicious fresh noodle at the restaurant." },
  "fresh pasta": { meaning: "fresh pasta 요리", pos: "n.", phonetic: "/fresh pasta/", example: "Order delicious fresh pasta at the restaurant." },
  "fresh pizza": { meaning: "fresh pizza 요리", pos: "n.", phonetic: "/fresh pizza/", example: "Order delicious fresh pizza at the restaurant." },
  "fresh pork": { meaning: "fresh pork 요리", pos: "n.", phonetic: "/fresh pork/", example: "Order delicious fresh pork at the restaurant." },
  "fresh produce": { meaning: "신선한 농산물", pos: "n.", phonetic: "/ˌfreʃ ˈproʊduːs/", example: "Buy fresh produce at the weekend farmers market." },
  "fresh rice": { meaning: "fresh rice 요리", pos: "n.", phonetic: "/fresh rice/", example: "Order delicious fresh rice at the restaurant." },
  "fresh salad": { meaning: "fresh salad 요리", pos: "n.", phonetic: "/fresh salad/", example: "Order delicious fresh salad at the restaurant." },
  "fresh salmon": { meaning: "fresh salmon 요리", pos: "n.", phonetic: "/fresh salmon/", example: "Order delicious fresh salmon at the restaurant." },
  "fresh sandwich": { meaning: "fresh sandwich 요리", pos: "n.", phonetic: "/fresh sandwich/", example: "Order delicious fresh sandwich at the restaurant." },
  "fresh shrimp": { meaning: "fresh shrimp 요리", pos: "n.", phonetic: "/fresh shrimp/", example: "Order delicious fresh shrimp at the restaurant." },
  "fresh soup": { meaning: "fresh soup 요리", pos: "n.", phonetic: "/fresh soup/", example: "Order delicious fresh soup at the restaurant." },
  "fresh taco": { meaning: "fresh taco 요리", pos: "n.", phonetic: "/fresh taco/", example: "Order delicious fresh taco at the restaurant." },
  "fresh tofu": { meaning: "fresh tofu 요리", pos: "n.", phonetic: "/fresh tofu/", example: "Order delicious fresh tofu at the restaurant." },
  "fresh veggie": { meaning: "fresh veggie 요리", pos: "n.", phonetic: "/fresh veggie/", example: "Order delicious fresh veggie at the restaurant." },
  "fresh waffle": { meaning: "fresh waffle 요리", pos: "n.", phonetic: "/fresh waffle/", example: "Order delicious fresh waffle at the restaurant." },
  "friction": { meaning: "마찰, 마찰력, 알력", pos: "n.", phonetic: "/ˈfrɪkʃn/", example: "Friction generates heat." },
  "fried beef": { meaning: "fried beef 요리", pos: "n.", phonetic: "/fried beef/", example: "Order delicious fried beef at the restaurant." },
  "fried bread": { meaning: "fried bread 요리", pos: "n.", phonetic: "/fried bread/", example: "Order delicious fried bread at the restaurant." },
  "fried burger": { meaning: "fried burger 요리", pos: "n.", phonetic: "/fried burger/", example: "Order delicious fried burger at the restaurant." },
  "fried chicken": { meaning: "후라이드 치킨", pos: "n.", phonetic: "/ˌfraɪd ˈtʃɪkɪn/", example: "Crunch into hot savory crispy fried chicken." },
  "fried crepe": { meaning: "fried crepe 요리", pos: "n.", phonetic: "/fried crepe/", example: "Order delicious fried crepe at the restaurant." },
  "fried curry": { meaning: "fried curry 요리", pos: "n.", phonetic: "/fried curry/", example: "Order delicious fried curry at the restaurant." },
  "fried noodle": { meaning: "fried noodle 요리", pos: "n.", phonetic: "/fried noodle/", example: "Order delicious fried noodle at the restaurant." },
  "fried pasta": { meaning: "fried pasta 요리", pos: "n.", phonetic: "/fried pasta/", example: "Order delicious fried pasta at the restaurant." },
  "fried pizza": { meaning: "fried pizza 요리", pos: "n.", phonetic: "/fried pizza/", example: "Order delicious fried pizza at the restaurant." },
  "fried pork": { meaning: "fried pork 요리", pos: "n.", phonetic: "/fried pork/", example: "Order delicious fried pork at the restaurant." },
  "fried rice": { meaning: "볶음밥", pos: "n.", phonetic: "/ˌfraɪd ˈraɪs/", example: "Wok-fry garlic shrimp fried rice for dinner." },
  "fried salad": { meaning: "fried salad 요리", pos: "n.", phonetic: "/fried salad/", example: "Order delicious fried salad at the restaurant." },
  "fried salmon": { meaning: "fried salmon 요리", pos: "n.", phonetic: "/fried salmon/", example: "Order delicious fried salmon at the restaurant." },
  "fried sandwich": { meaning: "fried sandwich 요리", pos: "n.", phonetic: "/fried sandwich/", example: "Order delicious fried sandwich at the restaurant." },
  "fried shrimp": { meaning: "fried shrimp 요리", pos: "n.", phonetic: "/fried shrimp/", example: "Order delicious fried shrimp at the restaurant." },
  "fried soup": { meaning: "fried soup 요리", pos: "n.", phonetic: "/fried soup/", example: "Order delicious fried soup at the restaurant." },
  "fried taco": { meaning: "fried taco 요리", pos: "n.", phonetic: "/fried taco/", example: "Order delicious fried taco at the restaurant." },
  "fried tofu": { meaning: "fried tofu 요리", pos: "n.", phonetic: "/fried tofu/", example: "Order delicious fried tofu at the restaurant." },
  "fried veggie": { meaning: "fried veggie 요리", pos: "n.", phonetic: "/fried veggie/", example: "Order delicious fried veggie at the restaurant." },
  "fried waffle": { meaning: "fried waffle 요리", pos: "n.", phonetic: "/fried waffle/", example: "Order delicious fried waffle at the restaurant." },
  "friend": { meaning: "친구, 벗", pos: "n.", phonetic: "/frend/", example: "A true friend is a great treasure." },
  "friendship": { meaning: "우정, 친선", pos: "n.", phonetic: "/ˈfrendʃɪp/", example: "Cherish honest and sincere friendship." },
  "front desk": { meaning: "호텔 프런트 데스크", pos: "n.", phonetic: "/ˌfrʌnt ˈdesk/", example: "Ask the front desk for extra towels." },
  "frontier": { meaning: "국경, 미개척 분야", pos: "n.", phonetic: "/frʌnˈtɪr/", example: "Explore new scientific frontiers." },
  "frozen yogurt": { meaning: "프로즌 요거트, 요거트 아이스크림", pos: "n.", phonetic: "/ˌfroʊzn ˈjoʊɡərt/", example: "Swirl tart frozen yogurt with mango toppings." },
  "fruit": { meaning: "과일, 결실, 열매", pos: "n.", phonetic: "/fruːt/", example: "Eat fresh fruit every morning." },
  "fruit smoothie": { meaning: "과일 스무디", pos: "n.", phonetic: "/ˈfruːt ˈsmuːði/", example: "Blend frozen berries and banana into a fruit smoothie." },
  "fruit stand": { meaning: "과일 가판대", pos: "n.", phonetic: "/ˈfruːt stænd/", example: "Buy ripe yellow mangoes at the local fruit stand." },
  "fruitful": { meaning: "결실 있는, 유익한, 생산적인", pos: "a.", phonetic: "/ˈfruːtfl/", example: "A fruitful and rewarding study session." },
  "frustrate": { meaning: "좌절시키다, 실망시키다", pos: "v.", phonetic: "/ˈfrʌstreɪt/", example: "Don't let small setbacks frustrate you." },
  "frying pan": { meaning: "프라이팬", pos: "n.", phonetic: "/ˈfraɪɪŋ pæn/", example: "Heat olive oil in a non-stick frying pan." },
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
  "garbage bag": { meaning: "쓰레기 봉투", pos: "n.", phonetic: "/ˈɡɑːrbɪdʒ bæɡ/", example: "Tie up the heavy garbage bag securely." },
  "garden": { meaning: "정원, 뜰; 원예를 하다", pos: "n./v.", phonetic: "/ˈɡɑːrdn/", example: "Plant red roses in the front garden." },
  "garden basket": { meaning: "garden basket (일상·여행 표현)", pos: "n.", phonetic: "/garden basket/", example: "Enjoy the wonderful garden basket during your trip." },
  "garden booth": { meaning: "garden booth (일상·여행 표현)", pos: "n.", phonetic: "/garden booth/", example: "Enjoy the wonderful garden booth during your trip." },
  "garden breeze": { meaning: "garden breeze (일상·여행 표현)", pos: "n.", phonetic: "/garden breeze/", example: "Enjoy the wonderful garden breeze during your trip." },
  "garden buffet": { meaning: "garden buffet (일상·여행 표현)", pos: "n.", phonetic: "/garden buffet/", example: "Enjoy the wonderful garden buffet during your trip." },
  "garden cafe": { meaning: "garden cafe (일상·여행 표현)", pos: "n.", phonetic: "/garden cafe/", example: "Enjoy the wonderful garden cafe during your trip." },
  "garden card": { meaning: "garden card (일상·여행 표현)", pos: "n.", phonetic: "/garden card/", example: "Enjoy the wonderful garden card during your trip." },
  "garden corner": { meaning: "garden corner (일상·여행 표현)", pos: "n.", phonetic: "/garden corner/", example: "Enjoy the wonderful garden corner during your trip." },
  "garden counter": { meaning: "garden counter (일상·여행 표현)", pos: "n.", phonetic: "/garden counter/", example: "Enjoy the wonderful garden counter during your trip." },
  "garden deck": { meaning: "garden deck (일상·여행 표현)", pos: "n.", phonetic: "/garden deck/", example: "Enjoy the wonderful garden deck during your trip." },
  "garden express": { meaning: "garden express (일상·여행 표현)", pos: "n.", phonetic: "/garden express/", example: "Enjoy the wonderful garden express during your trip." },
  "garden fare": { meaning: "garden fare (일상·여행 표현)", pos: "n.", phonetic: "/garden fare/", example: "Enjoy the wonderful garden fare during your trip." },
  "garden guide": { meaning: "garden guide (일상·여행 표현)", pos: "n.", phonetic: "/garden guide/", example: "Enjoy the wonderful garden guide during your trip." },
  "garden kiosk": { meaning: "garden kiosk (일상·여행 표현)", pos: "n.", phonetic: "/garden kiosk/", example: "Enjoy the wonderful garden kiosk during your trip." },
  "garden line": { meaning: "garden line (일상·여행 표현)", pos: "n.", phonetic: "/garden line/", example: "Enjoy the wonderful garden line during your trip." },
  "garden lounge": { meaning: "garden lounge (일상·여행 표현)", pos: "n.", phonetic: "/garden lounge/", example: "Enjoy the wonderful garden lounge during your trip." },
  "garden market": { meaning: "garden market (일상·여행 표현)", pos: "n.", phonetic: "/garden market/", example: "Enjoy the wonderful garden market during your trip." },
  "garden pass": { meaning: "garden pass (일상·여행 표현)", pos: "n.", phonetic: "/garden pass/", example: "Enjoy the wonderful garden pass during your trip." },
  "garden platter": { meaning: "garden platter (일상·여행 표현)", pos: "n.", phonetic: "/garden platter/", example: "Enjoy the wonderful garden platter during your trip." },
  "garden room": { meaning: "garden room (일상·여행 표현)", pos: "n.", phonetic: "/garden room/", example: "Enjoy the wonderful garden room during your trip." },
  "garden shuttle": { meaning: "garden shuttle (일상·여행 표현)", pos: "n.", phonetic: "/garden shuttle/", example: "Enjoy the wonderful garden shuttle during your trip." },
  "garden special": { meaning: "garden special (일상·여행 표현)", pos: "n.", phonetic: "/garden special/", example: "Enjoy the wonderful garden special during your trip." },
  "garden spot": { meaning: "garden spot (일상·여행 표현)", pos: "n.", phonetic: "/garden spot/", example: "Enjoy the wonderful garden spot during your trip." },
  "garden station": { meaning: "garden station (일상·여행 표현)", pos: "n.", phonetic: "/garden station/", example: "Enjoy the wonderful garden station during your trip." },
  "garden suite": { meaning: "garden suite (일상·여행 표현)", pos: "n.", phonetic: "/garden suite/", example: "Enjoy the wonderful garden suite during your trip." },
  "garden table": { meaning: "정원 테이블", pos: "n.", phonetic: "/garden table/", example: "Enjoy the wonderful garden table during your trip." },
  "garden ticket": { meaning: "garden ticket (일상·여행 표현)", pos: "n.", phonetic: "/garden ticket/", example: "Enjoy the wonderful garden ticket during your trip." },
  "garden tour": { meaning: "garden tour (일상·여행 표현)", pos: "n.", phonetic: "/garden tour/", example: "Enjoy the wonderful garden tour during your trip." },
  "garden trail": { meaning: "garden trail (일상·여행 표현)", pos: "n.", phonetic: "/garden trail/", example: "Enjoy the wonderful garden trail during your trip." },
  "garden view": { meaning: "garden view (일상·여행 표현)", pos: "n.", phonetic: "/garden view/", example: "Enjoy the wonderful garden view during your trip." },
  "garden walk": { meaning: "garden walk (일상·여행 표현)", pos: "n.", phonetic: "/garden walk/", example: "Enjoy the wonderful garden walk during your trip." },
  "garlic bread": { meaning: "마늘빵", pos: "n.", phonetic: "/ˈɡɑːrlɪk bred/", example: "Dip toasted garlic bread into warm tomato soup." },
  "gas station": { meaning: "주유소", pos: "n.", phonetic: "/ˈɡæs steɪʃn/", example: "Fill up the rental car tank at the gas station." },
  "gateway": { meaning: "관문, 출입구", pos: "n.", phonetic: "/ˈɡeɪtweɪ/", example: "Vocabulary is the gateway to English mastery." },
  "gelato": { meaning: "젤라토, 이탈리아 아이스크림", pos: "n.", phonetic: "/dʒəˈlɑːtoʊ/", example: "Taste pistachio and hazelnut gelato in Rome." },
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
  "gift card": { meaning: "상품권, 기프트 카드", pos: "n.", phonetic: "/ˈɡɪft kɑːrd/", example: "Redeem your coffee shop gift card on the app." },
  "gift shop": { meaning: "기념품점", pos: "n.", phonetic: "/ˈɡɪft ʃɑːp/", example: "Pick up postcards and keychains at the museum gift shop." },
  "ginger ale": { meaning: "진저에일(탄산음료)", pos: "n.", phonetic: "/ˌdʒɪndʒər ˈeɪl/", example: "Sip cold ginger ale to settle an upset stomach." },
  "ginger tea": { meaning: "생강차", pos: "n.", phonetic: "/ˈdʒɪndʒər tiː/", example: "Drink spicy honey ginger tea for a winter cold." },
  "girl": { meaning: "소녀, 여자아이", pos: "n.", phonetic: "/ɡɜːrl/", example: "The smart girl solved the puzzle." },
  "glacier": { meaning: "빙하", pos: "n.", phonetic: "/ˈɡleɪʃər/", example: "Ancient glaciers in polar regions." },
  "glamping": { meaning: "글램핑, 고급 캠핑", pos: "n.", phonetic: "/ˈɡlæmpɪŋ/", example: "Experience luxury glamping under starry skies." },
  "glance": { meaning: "힐끗 보다; 힐끗 봄", pos: "v./n.", phonetic: "/ɡlæns/", example: "Glance at the chapter summary." },
  "glass": { meaning: "유리, 유리잔, (복수) 안경", pos: "n.", phonetic: "/ɡlæs/", example: "Drink a glass of cold milk." },
  "glimpse": { meaning: "힐끗 보다; 언뜻 봄", pos: "v./n.", phonetic: "/ɡlɪmps/", example: "Catch a glimpse of the starry night." },
  "global": { meaning: "세계적인, 지구의, 전반적인", pos: "a.", phonetic: "/ˈɡloʊbl/", example: "A globalized digital society." },
  "glorious": { meaning: "영광스러운, 찬란한", pos: "a.", phonetic: "/ˈɡlɔːriəs/", example: "A glorious victory in the finals." },
  "glory": { meaning: "영광, 찬란함", pos: "n.", phonetic: "/ˈɡlɔːri/", example: "Celebrate the glory of victory." },
  "glove": { meaning: "장갑", pos: "n.", phonetic: "/ɡlʌv/", example: "Wear warm leather gloves in winter." },
  "gloves": { meaning: "장갑", pos: "n.", phonetic: "/ɡlʌvz/", example: "Wear warm leather gloves on snowy walks." },
  "gluten-free": { meaning: "글루텐 무첨가의", pos: "a.", phonetic: "/ˌɡluːtn ˈfriː/", example: "Request gluten-free pasta options from the server." },
  "golden": { meaning: "금빛의, 황금의, 귀중한", pos: "a.", phonetic: "/ˈɡoʊldn/", example: "Golden rules of language learning." },
  "good": { meaning: "좋은, 착한, 유익한", pos: "a.", phonetic: "/ɡʊd/", example: "Have a good habit of daily study." },
  "gorgeous": { meaning: "아주 멋진, 화려한", pos: "a.", phonetic: "/ˈɡɔːrdʒəs/", example: "A gorgeous sunset over the horizon." },
  "gourmet coffee": { meaning: "고급 스페셜티 커피", pos: "n.", phonetic: "/ɡʊrˈmeɪ ˈkɔːfi/", example: "Sample single-origin gourmet coffee beans." },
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
  "granola bar": { meaning: "그래놀라 바", pos: "n.", phonetic: "/ɡrəˈnoʊlə bɑːr/", example: "Pack a crunchy honey granola bar for hiking." },
  "grant": { meaning: "승인하다, 주다; 장학금, 보조금", pos: "v./n.", phonetic: "/ɡrænt/", example: "Granted a full university scholarship." },
  "grapefruit": { meaning: "자몽", pos: "n.", phonetic: "/ˈɡreɪpfruːt/", example: "Drink freshly squeezed ruby grapefruit juice." },
  "grasp": { meaning: "붙잡다, 완전히 이해하다; 파악", pos: "v./n.", phonetic: "/ɡræsp/", example: "Grasp the main theme of the story." },
  "grass": { meaning: "풀, 잔디", pos: "n.", phonetic: "/ɡræs/", example: "Sit on the soft green grass." },
  "grateful": { meaning: "감사하는, 고마워하는", pos: "a.", phonetic: "/ˈɡreɪtfl/", example: "Be grateful for everyday blessings." },
  "gratitude": { meaning: "감사, 고마움", pos: "n.", phonetic: "/ˈɡrætɪtuːd/", example: "Express heartfelt gratitude to your parents." },
  "gravity": { meaning: "중력, 인력, 엄숙함", pos: "n.", phonetic: "/ˈɡrævəti/", example: "Newton discovered universal gravity." },
  "greek yogurt": { meaning: "그릭 요거트", pos: "n.", phonetic: "/ˌɡriːk ˈjoʊɡərt/", example: "Mix thick Greek yogurt with honey and walnuts." },
  "green": { meaning: "녹색의, 푸른; 녹색", pos: "a./n.", phonetic: "/ɡriːn/", example: "Spring brings fresh green leaves." },
  "green salad": { meaning: "채소 샐러드", pos: "n.", phonetic: "/ˌɡriːn ˈsæləd/", example: "Start your meal with a crisp green salad." },
  "green tea latte": { meaning: "녹차 라테, 말차 라테", pos: "n.", phonetic: "/ˌɡriːn ˈtiː ˈlɑːteɪ/", example: "Order a warm matcha green tea latte with oat milk." },
  "grilled beef": { meaning: "grilled beef 요리", pos: "n.", phonetic: "/grilled beef/", example: "Order delicious grilled beef at the restaurant." },
  "grilled bread": { meaning: "grilled bread 요리", pos: "n.", phonetic: "/grilled bread/", example: "Order delicious grilled bread at the restaurant." },
  "grilled burger": { meaning: "grilled burger 요리", pos: "n.", phonetic: "/grilled burger/", example: "Order delicious grilled burger at the restaurant." },
  "grilled chicken": { meaning: "grilled chicken 요리", pos: "n.", phonetic: "/grilled chicken/", example: "Order delicious grilled chicken at the restaurant." },
  "grilled crepe": { meaning: "grilled crepe 요리", pos: "n.", phonetic: "/grilled crepe/", example: "Order delicious grilled crepe at the restaurant." },
  "grilled curry": { meaning: "grilled curry 요리", pos: "n.", phonetic: "/grilled curry/", example: "Order delicious grilled curry at the restaurant." },
  "grilled noodle": { meaning: "grilled noodle 요리", pos: "n.", phonetic: "/grilled noodle/", example: "Order delicious grilled noodle at the restaurant." },
  "grilled pasta": { meaning: "grilled pasta 요리", pos: "n.", phonetic: "/grilled pasta/", example: "Order delicious grilled pasta at the restaurant." },
  "grilled pizza": { meaning: "grilled pizza 요리", pos: "n.", phonetic: "/grilled pizza/", example: "Order delicious grilled pizza at the restaurant." },
  "grilled pork": { meaning: "grilled pork 요리", pos: "n.", phonetic: "/grilled pork/", example: "Order delicious grilled pork at the restaurant." },
  "grilled rice": { meaning: "grilled rice 요리", pos: "n.", phonetic: "/grilled rice/", example: "Order delicious grilled rice at the restaurant." },
  "grilled salad": { meaning: "grilled salad 요리", pos: "n.", phonetic: "/grilled salad/", example: "Order delicious grilled salad at the restaurant." },
  "grilled salmon": { meaning: "grilled salmon 요리", pos: "n.", phonetic: "/grilled salmon/", example: "Order delicious grilled salmon at the restaurant." },
  "grilled sandwich": { meaning: "grilled sandwich 요리", pos: "n.", phonetic: "/grilled sandwich/", example: "Order delicious grilled sandwich at the restaurant." },
  "grilled shrimp": { meaning: "grilled shrimp 요리", pos: "n.", phonetic: "/grilled shrimp/", example: "Order delicious grilled shrimp at the restaurant." },
  "grilled soup": { meaning: "grilled soup 요리", pos: "n.", phonetic: "/grilled soup/", example: "Order delicious grilled soup at the restaurant." },
  "grilled taco": { meaning: "grilled taco 요리", pos: "n.", phonetic: "/grilled taco/", example: "Order delicious grilled taco at the restaurant." },
  "grilled tofu": { meaning: "grilled tofu 요리", pos: "n.", phonetic: "/grilled tofu/", example: "Order delicious grilled tofu at the restaurant." },
  "grilled veggie": { meaning: "grilled veggie 요리", pos: "n.", phonetic: "/grilled veggie/", example: "Order delicious grilled veggie at the restaurant." },
  "grilled waffle": { meaning: "grilled waffle 요리", pos: "n.", phonetic: "/grilled waffle/", example: "Order delicious grilled waffle at the restaurant." },
  "grocery bag": { meaning: "장바구니, 식료품 봉투", pos: "n.", phonetic: "/ˈɡroʊsəri bæɡ/", example: "Pack reusable grocery bags for supermarket shopping." },
  "grocery store": { meaning: "식료품점, 슈퍼마켓", pos: "n.", phonetic: "/ˈɡroʊsəri stɔːr/", example: "Buy fresh milk and eggs at the neighborhood grocery store." },
  "ground": { meaning: "땅, 운동장, 지면", pos: "n.", phonetic: "/ɡraʊnd/", example: "Sit on the grassy ground." },
  "guacamole": { meaning: "과카몰리 (아보카도 딥)", pos: "n.", phonetic: "/ˌɡwɑːkəˈmoʊli/", example: "Scoop fresh creamy guacamole with crunchy tortilla chips." },
  "guarantee": { meaning: "보장하다, 보증하다; 보증", pos: "v./n.", phonetic: "/ˌɡærənˈtiː/", example: "Daily practice guarantees high test scores." },
  "guard": { meaning: "지키다, 보호하다; 경비원", pos: "v./n.", phonetic: "/ɡɑːrd/", example: "Guard your personal passwords." },
  "guardian": { meaning: "후견인, 보호자, 수호자", pos: "n.", phonetic: "/ˈɡɑːrdiən/", example: "Parents are legal guardians." },
  "guest house": { meaning: "게스트하우스", pos: "n.", phonetic: "/ˈɡest haʊs/", example: "Book a cozy private room at a beach guest house." },
  "guidance": { meaning: "지도, 안내, 지침", pos: "n.", phonetic: "/ˈɡaɪdns/", example: "Follow teacher guidance diligently." },
  "guidebook": { meaning: "여행 안내서, 가이드북", pos: "n.", phonetic: "/ˈɡaɪdbʊk/", example: "Check top tourist highlights in your travel guidebook." },
  "guilty": { meaning: "유죄의, 죄책감이 드는", pos: "a.", phonetic: "/ˈɡɪlti/", example: "He was found guilty of fraud." },
  "habitat": { meaning: "서식지, 거주 환경", pos: "n.", phonetic: "/ˈhæbɪtæt/", example: "Polar bears live in Arctic habitats." },
  "hair": { meaning: "머리카락, 털", pos: "n.", phonetic: "/her/", example: "She has long shiny black hair." },
  "hair conditioner": { meaning: "헤어 린스, 컨디셔너", pos: "n.", phonetic: "/ˈher kənˈdɪʃənər/", example: "Smooth hair with lavender scented hair conditioner." },
  "hair dryer": { meaning: "헤어드라이어", pos: "n.", phonetic: "/ˈher draɪər/", example: "The hotel bathroom is equipped with a high-power hair dryer." },
  "hair oil": { meaning: "헤어 오일, 에센스", pos: "n.", phonetic: "/ˈher ɔɪl/", example: "Apply argan hair oil to protect dry hair tips." },
  "hair salon": { meaning: "미용실, 헤어샵", pos: "n.", phonetic: "/ˈher səˌlɑːn/", example: "Make a reservation at a trendy downtown hair salon." },
  "half-board": { meaning: "1일 2식 포함(조식+석식)", pos: "n.", phonetic: "/ˌhæf ˈbɔːrd/", example: "Choose the half-board option for hotel dining." },
  "halt": { meaning: "멈추다, 중단시키다; 정지", pos: "v./n.", phonetic: "/hɔːlt/", example: "Production ground to a halt." },
  "hand": { meaning: "손; 건네주다", pos: "n./v.", phonetic: "/hænd/", example: "Raise your hand to ask questions." },
  "hand cream": { meaning: "핸드크림", pos: "n.", phonetic: "/ˈhænd kriːm/", example: "Rub shea butter hand cream on dry palms." },
  "hand luggage": { meaning: "기내 반입 수하물", pos: "n.", phonetic: "/ˈhænd ˈlʌɡɪdʒ/", example: "Keep essential passport and medicines in your hand luggage." },
  "hand sanitizer": { meaning: "손 소독제", pos: "n.", phonetic: "/ˈhænd ˈsænɪtaɪzər/", example: "Disinfect hands using gel hand sanitizer." },
  "hand towel": { meaning: "손수건, 핸드 타월", pos: "n.", phonetic: "/ˈhænd ˈtaʊəl/", example: "Hang a clean cotton hand towel beside the sink." },
  "handbag": { meaning: "핸드백, 손가방", pos: "n.", phonetic: "/ˈhændbæɡ/", example: "Keep your lipstick inside your designer handbag." },
  "handle": { meaning: "다루다, 처리하다; 손잡이", pos: "v./n.", phonetic: "/ˈhændl/", example: "Handle challenging tasks calmly." },
  "happy": { meaning: "행복한, 기쁜, 만족스러운", pos: "a.", phonetic: "/ˈhæpi/", example: "A happy heart makes a cheerful face." },
  "harbor": { meaning: "항구, 피난처; 품다", pos: "n./v.", phonetic: "/ˈhɑːrbər/", example: "Ships docked in the safe harbor." },
  "hard-boiled": { meaning: "완숙의 (달걀)", pos: "a.", phonetic: "/ˌhɑːrd ˈbɔɪld/", example: "Pack hard-boiled eggs for a picnic protein snack." },
  "hardly": { meaning: "거의 ~않다", pos: "ad.", phonetic: "/ˈhɑːrdli/", example: "I could hardly hear the speaker." },
  "hardship": { meaning: "고난, 고초, 역경", pos: "n.", phonetic: "/ˈhɑːrdʃɪp/", example: "Overcome financial hardship through perseverance." },
  "harm": { meaning: "해치다, 손상시키다; 해악", pos: "v./n.", phonetic: "/hɑːrm/", example: "Smoking causes immense physical harm." },
  "harmony": { meaning: "조화, 화합, 화음", pos: "n.", phonetic: "/ˈhɑːrməni/", example: "Live in harmony with peers and nature." },
  "harsh": { meaning: "가혹한, 냉혹한, 거친", pos: "a.", phonetic: "/hɑːrʃ/", example: "Withstand harsh winter weather." },
  "harvest": { meaning: "수확하다; 수확, 결실", pos: "v./n.", phonetic: "/ˈhɑːrvɪst/", example: "Harvest golden crops in autumn." },
  "hash browns": { meaning: "해시브라운 (감자 패티)", pos: "n.", phonetic: "/ˈhæʃ braʊnz/", example: "Enjoy crispy golden hash browns with breakfast eggs." },
  "hat": { meaning: "모자", pos: "n.", phonetic: "/hæt/", example: "Put on your warm winter hat." },
  "hazard": { meaning: "위험, 위험 요소; 감행하다", pos: "n./v.", phonetic: "/ˈhæzərd/", example: "Fire is an occupational hazard." },
  "hazelnut syrup": { meaning: "헤이즐넛 시럽", pos: "n.", phonetic: "/ˈheɪzlnʌt ˈsɪrəp/", example: "Add two pumps of hazelnut syrup to your latte." },
  "head": { meaning: "머리, 우두머리; 향하다", pos: "n./v.", phonetic: "/hed/", example: "Nod your head in agreement." },
  "header": { meaning: "머리말, 헤더, 헤딩", pos: "n.", phonetic: "/ˈhedər/", example: "Score a goal with a sharp soccer header." },
  "headline": { meaning: "표제, 헤드라인, 중요 뉴스", pos: "n.", phonetic: "/ˈhedlaɪn/", example: "Read top international news headlines." },
  "headphone jack": { meaning: "헤드폰 단자", pos: "n.", phonetic: "/ˈhedfoʊn dʒæk/", example: "Plug into the airplane seat headphone jack for movies." },
  "headphones": { meaning: "헤드폰, 헤드셋", pos: "n.", phonetic: "/ˈhedfoʊnz/", example: "Wear noise-canceling headphones to study quietly." },
  "headquarters": { meaning: "본부, 본사", pos: "n.", phonetic: "/ˈhedkwɔːrtərz/", example: "The company headquarters is in Seoul." },
  "heal": { meaning: "치유되다, 낫다, 치료하다", pos: "v.", phonetic: "/hiːl/", example: "Wounds heal with proper rest and care." },
  "healthy": { meaning: "건강한, 유익한", pos: "a.", phonetic: "/ˈhelθi/", example: "Eat a well-balanced healthy diet." },
  "healthy snack": { meaning: "건강 간식", pos: "n.", phonetic: "/ˈhelθi snæk/", example: "Nuts and dried fruits make a perfect healthy snack." },
  "hear": { meaning: "듣다, 소식이 들리다", pos: "v.", phonetic: "/hɪr/", example: "I hear beautiful birdsong outside." },
  "heart": { meaning: "심장, 마음, 중심", pos: "n.", phonetic: "/hɑːrt/", example: "Study English with all your heart." },
  "heartbeat": { meaning: "심장 박동", pos: "n.", phonetic: "/ˈhɑːrtbiːt/", example: "A steady and calm heartbeat." },
  "heating pad": { meaning: "온열 패드, 찜질기", pos: "n.", phonetic: "/ˈhiːtɪŋ pæd/", example: "Place a warm heating pad on your sore lower back." },
  "heaven": { meaning: "하늘, 천국, 낙원", pos: "n.", phonetic: "/ˈhevn/", example: "Stars shine bright in the heavens." },
  "heavy": { meaning: "무거운, 묵직한, 심한", pos: "a.", phonetic: "/ˈhevi/", example: "This suitcase is very heavy." },
  "hello": { meaning: "안녕, 여보세요", pos: "interj.", phonetic: "/həˈloʊ/", example: "Say hello to your teachers politely." },
  "helmet": { meaning: "헬멧, 안전모", pos: "n.", phonetic: "/ˈhelmɪt/", example: "Always wear a bicycle safety helmet." },
  "help": { meaning: "돕다; 도움, 원조", pos: "v./n.", phonetic: "/help/", example: "Help your classmates whenever possible." },
  "herbal tea": { meaning: "허브티, 약초차", pos: "n.", phonetic: "/ˈɜːrbl tiː/", example: "Unwind in the evening with caffeine-free herbal tea." },
  "heritage": { meaning: "유산, 전통", pos: "n.", phonetic: "/ˈherɪtɪdʒ/", example: "Preserve world cultural heritage." },
  "heroic": { meaning: "영웅적인, 용맹한", pos: "a.", phonetic: "/həˈroʊɪk/", example: "Heroic deeds of brave rescuers." },
  "hesitate": { meaning: "망설이다, 주저하다", pos: "v.", phonetic: "/ˈhezɪteɪt/", example: "Don't hesitate to ask questions." },
  "hierarchy": { meaning: "계급, 계층 구조, 위계", pos: "n.", phonetic: "/ˈhaɪərɑːrki/", example: "A strict corporate hierarchy." },
  "high": { meaning: "높은; 높이", pos: "a./ad.", phonetic: "/haɪ/", example: "Aim high and work hard." },
  "high heels": { meaning: "하이힐, 굽 높은 구두", pos: "n.", phonetic: "/ˌhaɪ ˈhiːlz/", example: "She matched red high heels with her evening dress." },
  "highlight": { meaning: "강조하다; 주요 부분", pos: "v./n.", phonetic: "/ˈhaɪlaɪt/", example: "Highlight key vocabulary words in yellow." },
  "highway": { meaning: "고속도로, 간선도로", pos: "n.", phonetic: "/ˈhaɪweɪ/", example: "Drive safely along the expressway highway." },
  "hiking boots": { meaning: "등산화", pos: "n.", phonetic: "/ˈhaɪkɪŋ buːts/", example: "Lace up waterproof hiking boots before climbing." },
  "hiking trail": { meaning: "등산로, 하이킹 코스", pos: "n.", phonetic: "/ˈhaɪkɪŋ treɪl/", example: "Follow the marked hiking trail to the summit." },
  "hill": { meaning: "언덕, 언덕길", pos: "n.", phonetic: "/hɪl/", example: "Walk up the gentle grassy hill." },
  "hinder": { meaning: "방해하다, 저해하다", pos: "v.", phonetic: "/ˈhɪndər/", example: "Loud noise hinders deep concentration." },
  "hint": { meaning: "힌트, 단서, 암시; 넌지시 말하다", pos: "n./v.", phonetic: "/hɪnt/", example: "Use spelling hints when memorizing." },
  "historian": { meaning: "역사가, 사학자", pos: "n.", phonetic: "/hɪˈstɔːriən/", example: "Historians analyze ancient manuscripts." },
  "historic site": { meaning: "역사 유적지", pos: "n.", phonetic: "/hɪˈstɔːrɪk saɪt/", example: "Take a walking tour of the ancient historic site." },
  "holiday": { meaning: "휴일, 공휴일, 방학", pos: "n.", phonetic: "/ˈhɑːlədeɪ/", example: "Enjoy a relaxing summer holiday." },
  "holistic": { meaning: "전체론적인, 종합적인", pos: "a.", phonetic: "/hoʊˈlɪstɪk/", example: "A holistic approach to education." },
  "home": { meaning: "집, 고향; 집으로", pos: "n./ad.", phonetic: "/hoʊm/", example: "There is no place like home." },
  "homestay": { meaning: "홈스테이, 가정 민박", pos: "n.", phonetic: "/ˈhoʊmsteɪ/", example: "Learn local culture by staying with a welcoming homestay family." },
  "honey mustard": { meaning: "허니 머스터드 소스", pos: "n.", phonetic: "/ˈhʌni ˈmʌstərd/", example: "Dip crispy chicken fingers in honey mustard." },
  "hoodie": { meaning: "후드티, 후드 점퍼", pos: "n.", phonetic: "/ˈhʊdi/", example: "Pull on an oversized fleece hoodie on rainy days." },
  "hope": { meaning: "희망하다, 바라다; 희망", pos: "v./n.", phonetic: "/hoʊp/", example: "I hope you pass the exam." },
  "horizon": { meaning: "지평선, 수평선, 시야", pos: "n.", phonetic: "/həˈraɪzn/", example: "The sun rises over the eastern horizon." },
  "horizontal": { meaning: "수평의, 가로의", pos: "a.", phonetic: "/ˌhɔːrɪˈzɑːntl/", example: "Draw a horizontal line across the page." },
  "horse": { meaning: "말(동물)", pos: "n.", phonetic: "/hɔːrs/", example: "Riding a horse across the field." },
  "hospital": { meaning: "병원", pos: "n.", phonetic: "/ˈhɑːspɪtl/", example: "Doctors and nurses work in hospitals." },
  "hospitality": { meaning: "환대, 친절", pos: "n.", phonetic: "/ˌhɑːspɪˈtæləti/", example: "Treat travelers with warm hospitality." },
  "hostel": { meaning: "호스텔, 게스트하우스", pos: "n.", phonetic: "/ˈhɑːstl/", example: "Meet international backpackers at the youth hostel." },
  "hostile": { meaning: "적대적인, 비우호적인", pos: "a.", phonetic: "/ˈhɑːstl/", example: "Living in a hostile environment." },
  "hot": { meaning: "뜨거운, 더운, 매운", pos: "a.", phonetic: "/hɑːt/", example: "Drink a cup of hot chocolate." },
  "hot chocolate": { meaning: "핫초코, 핫초콜릿", pos: "n.", phonetic: "/ˌhɑːt ˈtʃɑːklət/", example: "Top steaming hot chocolate with fluffy marshmallows." },
  "hot spring": { meaning: "온천", pos: "n.", phonetic: "/ˌhɑːt ˈsprɪŋ/", example: "Soak in a natural outdoor hot spring bath." },
  "hot tub": { meaning: "자쿠지, 온수 욕조", pos: "n.", phonetic: "/ˈhɑːt tʌb/", example: "Relax tired muscles in the chalet's hot tub." },
  "hotel": { meaning: "호텔", pos: "n.", phonetic: "/hoʊˈtel/", example: "Stay at a cozy hotel during travel." },
  "hotel basket": { meaning: "hotel basket (일상·여행 표현)", pos: "n.", phonetic: "/hotel basket/", example: "Enjoy the wonderful hotel basket during your trip." },
  "hotel booth": { meaning: "hotel booth (일상·여행 표현)", pos: "n.", phonetic: "/hotel booth/", example: "Enjoy the wonderful hotel booth during your trip." },
  "hotel breeze": { meaning: "hotel breeze (일상·여행 표현)", pos: "n.", phonetic: "/hotel breeze/", example: "Enjoy the wonderful hotel breeze during your trip." },
  "hotel buffet": { meaning: "hotel buffet (일상·여행 표현)", pos: "n.", phonetic: "/hotel buffet/", example: "Enjoy the wonderful hotel buffet during your trip." },
  "hotel cafe": { meaning: "hotel cafe (일상·여행 표현)", pos: "n.", phonetic: "/hotel cafe/", example: "Enjoy the wonderful hotel cafe during your trip." },
  "hotel card": { meaning: "hotel card (일상·여행 표현)", pos: "n.", phonetic: "/hotel card/", example: "Enjoy the wonderful hotel card during your trip." },
  "hotel corner": { meaning: "hotel corner (일상·여행 표현)", pos: "n.", phonetic: "/hotel corner/", example: "Enjoy the wonderful hotel corner during your trip." },
  "hotel counter": { meaning: "hotel counter (일상·여행 표현)", pos: "n.", phonetic: "/hotel counter/", example: "Enjoy the wonderful hotel counter during your trip." },
  "hotel deck": { meaning: "hotel deck (일상·여행 표현)", pos: "n.", phonetic: "/hotel deck/", example: "Enjoy the wonderful hotel deck during your trip." },
  "hotel express": { meaning: "hotel express (일상·여행 표현)", pos: "n.", phonetic: "/hotel express/", example: "Enjoy the wonderful hotel express during your trip." },
  "hotel fare": { meaning: "hotel fare (일상·여행 표현)", pos: "n.", phonetic: "/hotel fare/", example: "Enjoy the wonderful hotel fare during your trip." },
  "hotel guide": { meaning: "hotel guide (일상·여행 표현)", pos: "n.", phonetic: "/hotel guide/", example: "Enjoy the wonderful hotel guide during your trip." },
  "hotel key": { meaning: "호텔 객실 열쇠, 카드키", pos: "n.", phonetic: "/hoʊˈtel kiː/", example: "Tap your hotel key card on the door sensor." },
  "hotel kiosk": { meaning: "hotel kiosk (일상·여행 표현)", pos: "n.", phonetic: "/hotel kiosk/", example: "Enjoy the wonderful hotel kiosk during your trip." },
  "hotel line": { meaning: "hotel line (일상·여행 표현)", pos: "n.", phonetic: "/hotel line/", example: "Enjoy the wonderful hotel line during your trip." },
  "hotel lounge": { meaning: "호텔 라운지", pos: "n.", phonetic: "/hotel lounge/", example: "Enjoy the wonderful hotel lounge during your trip." },
  "hotel market": { meaning: "hotel market (일상·여행 표현)", pos: "n.", phonetic: "/hotel market/", example: "Enjoy the wonderful hotel market during your trip." },
  "hotel pass": { meaning: "hotel pass (일상·여행 표현)", pos: "n.", phonetic: "/hotel pass/", example: "Enjoy the wonderful hotel pass during your trip." },
  "hotel platter": { meaning: "hotel platter (일상·여행 표현)", pos: "n.", phonetic: "/hotel platter/", example: "Enjoy the wonderful hotel platter during your trip." },
  "hotel reservation": { meaning: "호텔 예약", pos: "n.", phonetic: "/hoʊˈtel ˌrezərˈveɪʃn/", example: "Confirm your hotel reservation confirmation number." },
  "hotel room": { meaning: "hotel room (일상·여행 표현)", pos: "n.", phonetic: "/hotel room/", example: "Enjoy the wonderful hotel room during your trip." },
  "hotel shuttle": { meaning: "hotel shuttle (일상·여행 표현)", pos: "n.", phonetic: "/hotel shuttle/", example: "Enjoy the wonderful hotel shuttle during your trip." },
  "hotel special": { meaning: "hotel special (일상·여행 표현)", pos: "n.", phonetic: "/hotel special/", example: "Enjoy the wonderful hotel special during your trip." },
  "hotel spot": { meaning: "hotel spot (일상·여행 표현)", pos: "n.", phonetic: "/hotel spot/", example: "Enjoy the wonderful hotel spot during your trip." },
  "hotel station": { meaning: "hotel station (일상·여행 표현)", pos: "n.", phonetic: "/hotel station/", example: "Enjoy the wonderful hotel station during your trip." },
  "hotel suite": { meaning: "hotel suite (일상·여행 표현)", pos: "n.", phonetic: "/hotel suite/", example: "Enjoy the wonderful hotel suite during your trip." },
  "hotel table": { meaning: "hotel table (일상·여행 표현)", pos: "n.", phonetic: "/hotel table/", example: "Enjoy the wonderful hotel table during your trip." },
  "hotel ticket": { meaning: "hotel ticket (일상·여행 표현)", pos: "n.", phonetic: "/hotel ticket/", example: "Enjoy the wonderful hotel ticket during your trip." },
  "hotel tour": { meaning: "hotel tour (일상·여행 표현)", pos: "n.", phonetic: "/hotel tour/", example: "Enjoy the wonderful hotel tour during your trip." },
  "hotel trail": { meaning: "hotel trail (일상·여행 표현)", pos: "n.", phonetic: "/hotel trail/", example: "Enjoy the wonderful hotel trail during your trip." },
  "hotel view": { meaning: "hotel view (일상·여행 표현)", pos: "n.", phonetic: "/hotel view/", example: "Enjoy the wonderful hotel view during your trip." },
  "hotel walk": { meaning: "hotel walk (일상·여행 표현)", pos: "n.", phonetic: "/hotel walk/", example: "Enjoy the wonderful hotel walk during your trip." },
  "hour": { meaning: "시간, 1시간", pos: "n.", phonetic: "/ˈaʊər/", example: "Study English for one hour daily." },
  "house": { meaning: "집, 주택; 수용하다", pos: "n./v.", phonetic: "/haʊs/", example: "Build a safe and cozy house." },
  "household": { meaning: "가정, 가구; 가정의", pos: "n./a.", phonetic: "/ˈhaʊshoʊld/", example: "Reduce monthly household expenses." },
  "housekeeping": { meaning: "객실 청소 서비스", pos: "n.", phonetic: "/ˈhaʊskiːpɪŋ/", example: "Call housekeeping to request clean bed sheets." },
  "huge": { meaning: "거대한, 막대한", pos: "a.", phonetic: "/hjuːdʒ/", example: "Made huge academic progress." },
  "humanity": { meaning: "인류, 인간성, 인도주의", pos: "n.", phonetic: "/hjuːˈmænəti/", example: "Serve humanity through science and art." },
  "humble": { meaning: "겸손한, 소박한; 겸손하게 만들다", pos: "a./v.", phonetic: "/ˈhʌmbl/", example: "Stay humble despite high success." },
  "hummus": { meaning: "후무스 (병아리콩 딥)", pos: "n.", phonetic: "/ˈhʊməs/", example: "Dip warm pita bread in olive-oil drizzled hummus." },
  "hunger": { meaning: "배고픔, 갈망; 갈망하다", pos: "n./v.", phonetic: "/ˈhʌŋɡər/", example: "Satisfy your hunger for knowledge." },
  "hungry": { meaning: "배고픈, 갈망하는", pos: "a.", phonetic: "/ˈhʌŋɡri/", example: "Eat a healthy snack when you are hungry." },
  "hurricane": { meaning: "허리케인, 폭풍", pos: "n.", phonetic: "/ˈhɜːrəkən/", example: "Prepare safety kits for hurricanes." },
  "hurry": { meaning: "서두르다; 서두름", pos: "v./n.", phonetic: "/ˈhɜːri/", example: "Hurry up or we will miss the bus." },
  "hypothesis": { meaning: "가설, 가정", pos: "n.", phonetic: "/haɪˈpɑːθəsɪs/", example: "Formulate a testable scientific hypothesis." },
  "ice": { meaning: "얼음, 빙판", pos: "n.", phonetic: "/aɪs/", example: "Put ice cubes in your iced tea." },
  "ice cream cone": { meaning: "아이스크림 콘", pos: "n.", phonetic: "/ˈaɪs kriːm koʊn/", example: "Lick a two-scoop waffle ice cream cone." },
  "ice cube": { meaning: "각얼음, 얼음 조각", pos: "n.", phonetic: "/ˈaɪs kjuːb/", example: "Drop a few ice cubes into your lemonade." },
  "ice skating": { meaning: "아이스스케이팅", pos: "n.", phonetic: "/ˈaɪs skeɪtɪŋ/", example: "Go ice skating on the outdoor winter rink." },
  "iced americano": { meaning: "아이스 아메리카노, 아아", pos: "n.", phonetic: "/ˌaɪst əˌmerɪˈkɑːnoʊ/", example: "Order a tall iced americano on hot summer days." },
  "iced latte": { meaning: "아이스 라테", pos: "n.", phonetic: "/ˌaɪst ˈlɑːteɪ/", example: "Sip an iced latte through a paper straw." },
  "iced tea": { meaning: "아이스티, 냉차", pos: "n.", phonetic: "/ˌaɪst ˈtiː/", example: "Sweet peach iced tea is super refreshing." },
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
  "information center": { meaning: "안내소, 관광 안내 센터", pos: "n.", phonetic: "/ˌɪnfərˈmeɪʃn ˈsentər/", example: "Get bus schedules at the tourist information center." },
  "information desk": { meaning: "안내 데스크", pos: "n.", phonetic: "/ˌɪnfərˈmeɪʃn desk/", example: "Ask the information desk for lost and found items." },
  "infrastructure": { meaning: "기반 시설, 인프라", pos: "n.", phonetic: "/ˈɪnfrəstrʌktʃər/", example: "Modern digital school infrastructure." },
  "ingredient": { meaning: "재료, 성분, 구성요소", pos: "n.", phonetic: "/ɪnˈɡriːdiənt/", example: "Effort is a key ingredient of triumph." },
  "inhabit": { meaning: "거주하다, 서식하다", pos: "v.", phonetic: "/ɪnˈhæbɪt/", example: "Tigers inhabit dense jungles." },
  "inherent": { meaning: "내재된, 타고난, 고유의", pos: "a.", phonetic: "/ɪnˈhɪrənt/", example: "Curiosity is inherent in all humans." },
  "inherit": { meaning: "상속하다, 물려받다", pos: "v.", phonetic: "/ɪnˈherɪt/", example: "Inherit wisdom from past generations." },
  "initial": { meaning: "초기의, 처음의; 머리글자", pos: "a./n.", phonetic: "/ɪˈnɪʃl/", example: "Overcome initial learning hurdles." },
  "initiate": { meaning: "시작하다, 착수하다, 창시하다", pos: "v.", phonetic: "/ɪˈnɪʃieɪt/", example: "Initiate a school recycling project." },
  "initiative": { meaning: "주도권, 솔선, 계획", pos: "n.", phonetic: "/ɪˈnɪʃətɪv/", example: "Take the personal initiative to study daily." },
  "injure": { meaning: "다치게 하다, 손상시키다", pos: "v.", phonetic: "/ˈɪndʒər/", example: "Wear a helmet to avoid injury." },
  "inn": { meaning: "여관, 전통 숙소", pos: "n.", phonetic: "/ɪn/", example: "Stay overnight at a quiet country inn." },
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
  "insurance policy": { meaning: "보험 증권, 보험 약관", pos: "n.", phonetic: "/ɪnˈʃʊrəns ˈpɑːləsi/", example: "Check medical coverage on your travel insurance policy." },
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
  "international airport": { meaning: "국제공항", pos: "n.", phonetic: "/ˌɪntərˈnæʃnəl ˈerpɔːrt/", example: "Take the express subway to Incheon International Airport." },
  "internet cafe": { meaning: "인터넷 카페, PC방", pos: "n.", phonetic: "/ˈɪntərnet kæˈfeɪ/", example: "Print boarding passes at the 24-hour internet cafe." },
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
  "ironing board": { meaning: "다리미판", pos: "n.", phonetic: "/ˈaɪərnɪŋ bɔːrd/", example: "Set up the ironing board to press your dress shirt." },
  "island": { meaning: "섬", pos: "n.", phonetic: "/ˈaɪlənd/", example: "Jeju is a famous volcanic island in Korea." },
  "island basket": { meaning: "island basket (일상·여행 표현)", pos: "n.", phonetic: "/island basket/", example: "Enjoy the wonderful island basket during your trip." },
  "island booth": { meaning: "island booth (일상·여행 표현)", pos: "n.", phonetic: "/island booth/", example: "Enjoy the wonderful island booth during your trip." },
  "island breeze": { meaning: "island breeze (일상·여행 표현)", pos: "n.", phonetic: "/island breeze/", example: "Enjoy the wonderful island breeze during your trip." },
  "island buffet": { meaning: "island buffet (일상·여행 표현)", pos: "n.", phonetic: "/island buffet/", example: "Enjoy the wonderful island buffet during your trip." },
  "island cafe": { meaning: "island cafe (일상·여행 표현)", pos: "n.", phonetic: "/island cafe/", example: "Enjoy the wonderful island cafe during your trip." },
  "island card": { meaning: "island card (일상·여행 표현)", pos: "n.", phonetic: "/island card/", example: "Enjoy the wonderful island card during your trip." },
  "island corner": { meaning: "island corner (일상·여행 표현)", pos: "n.", phonetic: "/island corner/", example: "Enjoy the wonderful island corner during your trip." },
  "island counter": { meaning: "island counter (일상·여행 표현)", pos: "n.", phonetic: "/island counter/", example: "Enjoy the wonderful island counter during your trip." },
  "island deck": { meaning: "island deck (일상·여행 표현)", pos: "n.", phonetic: "/island deck/", example: "Enjoy the wonderful island deck during your trip." },
  "island express": { meaning: "island express (일상·여행 표현)", pos: "n.", phonetic: "/island express/", example: "Enjoy the wonderful island express during your trip." },
  "island fare": { meaning: "island fare (일상·여행 표현)", pos: "n.", phonetic: "/island fare/", example: "Enjoy the wonderful island fare during your trip." },
  "island guide": { meaning: "island guide (일상·여행 표현)", pos: "n.", phonetic: "/island guide/", example: "Enjoy the wonderful island guide during your trip." },
  "island kiosk": { meaning: "island kiosk (일상·여행 표현)", pos: "n.", phonetic: "/island kiosk/", example: "Enjoy the wonderful island kiosk during your trip." },
  "island line": { meaning: "island line (일상·여행 표현)", pos: "n.", phonetic: "/island line/", example: "Enjoy the wonderful island line during your trip." },
  "island lounge": { meaning: "island lounge (일상·여행 표현)", pos: "n.", phonetic: "/island lounge/", example: "Enjoy the wonderful island lounge during your trip." },
  "island market": { meaning: "island market (일상·여행 표현)", pos: "n.", phonetic: "/island market/", example: "Enjoy the wonderful island market during your trip." },
  "island pass": { meaning: "island pass (일상·여행 표현)", pos: "n.", phonetic: "/island pass/", example: "Enjoy the wonderful island pass during your trip." },
  "island platter": { meaning: "island platter (일상·여행 표현)", pos: "n.", phonetic: "/island platter/", example: "Enjoy the wonderful island platter during your trip." },
  "island room": { meaning: "island room (일상·여행 표현)", pos: "n.", phonetic: "/island room/", example: "Enjoy the wonderful island room during your trip." },
  "island shuttle": { meaning: "island shuttle (일상·여행 표현)", pos: "n.", phonetic: "/island shuttle/", example: "Enjoy the wonderful island shuttle during your trip." },
  "island special": { meaning: "island special (일상·여행 표현)", pos: "n.", phonetic: "/island special/", example: "Enjoy the wonderful island special during your trip." },
  "island spot": { meaning: "island spot (일상·여행 표현)", pos: "n.", phonetic: "/island spot/", example: "Enjoy the wonderful island spot during your trip." },
  "island station": { meaning: "island station (일상·여행 표현)", pos: "n.", phonetic: "/island station/", example: "Enjoy the wonderful island station during your trip." },
  "island suite": { meaning: "island suite (일상·여행 표현)", pos: "n.", phonetic: "/island suite/", example: "Enjoy the wonderful island suite during your trip." },
  "island table": { meaning: "island table (일상·여행 표현)", pos: "n.", phonetic: "/island table/", example: "Enjoy the wonderful island table during your trip." },
  "island ticket": { meaning: "island ticket (일상·여행 표현)", pos: "n.", phonetic: "/island ticket/", example: "Enjoy the wonderful island ticket during your trip." },
  "island tour": { meaning: "섬 관광 투어", pos: "n.", phonetic: "/island tour/", example: "Enjoy the wonderful island tour during your trip." },
  "island trail": { meaning: "island trail (일상·여행 표현)", pos: "n.", phonetic: "/island trail/", example: "Enjoy the wonderful island trail during your trip." },
  "island view": { meaning: "island view (일상·여행 표현)", pos: "n.", phonetic: "/island view/", example: "Enjoy the wonderful island view during your trip." },
  "island walk": { meaning: "island walk (일상·여행 표현)", pos: "n.", phonetic: "/island walk/", example: "Enjoy the wonderful island walk during your trip." },
  "isolate": { meaning: "격리하다, 고립시키다", pos: "v.", phonetic: "/ˈaɪsəleɪt/", example: "Isolate and master difficult words." },
  "issue": { meaning: "문제, 쟁점, 발행물; 발표하다", pos: "n./v.", phonetic: "/ˈɪʃuː/", example: "Discuss pressing environmental issues." },
  "italian soda": { meaning: "이탈리안 소다 (시럽 탄산수)", pos: "n.", phonetic: "/ɪˌtæliən ˈsoʊdə/", example: "Mix raspberry syrup and club soda for an Italian soda." },
  "item": { meaning: "항목, 품목, 물품", pos: "n.", phonetic: "/ˈaɪtəm/", example: "Check each item on the study list." },
  "iterate": { meaning: "반복하다, 되풀이하다", pos: "v.", phonetic: "/ˈɪtəreɪt/", example: "Iterate quizzes until you reach 100%." },
  "itinerary": { meaning: "여행 일정표", pos: "n.", phonetic: "/aɪˈtɪnəreri/", example: "Check our 5-day Kyoto travel itinerary." },
  "jacket": { meaning: "재킷, 상의", pos: "n.", phonetic: "/ˈdʒækɪt/", example: "Zip up your warm winter jacket." },
  "jalapeno": { meaning: "할라피뇨(매운 고추)", pos: "n.", phonetic: "/ˌhɑːləˈpeɪnjoʊ/", example: "Top your spicy nachos with sliced pickled jalapenos." },
  "jasmine tea": { meaning: "자스민 차", pos: "n.", phonetic: "/ˈdʒæzmɪn tiː/", example: "Smell the fragrant aroma of hot jasmine tea." },
  "jealous": { meaning: "질투하는, 시기하는", pos: "a.", phonetic: "/ˈdʒeləs/", example: "Don't be jealous of others' success." },
  "jeans": { meaning: "청바지", pos: "n.", phonetic: "/dʒiːnz/", example: "Wear comfortable blue denim jeans for traveling." },
  "jet lag": { meaning: "시차 피로, 시차증", pos: "n.", phonetic: "/ˈdʒet læɡ/", example: "Drink plenty of water to overcome jet lag." },
  "jogging pants": { meaning: "트레이닝 바지, 조깅 팬츠", pos: "n.", phonetic: "/ˈdʒɑːɡɪŋ pænts/", example: "Slip into cozy fleece jogging pants for lounging." },
  "jogging track": { meaning: "조깅 코스, 달리기 트랙", pos: "n.", phonetic: "/ˈdʒɑːɡɪŋ træk/", example: "Run morning laps on the park's jogging track." },
  "journal": { meaning: "학술지, 일기, 저널", pos: "n.", phonetic: "/ˈdʒɜːrnl/", example: "Write in your English journal daily." },
  "journey": { meaning: "여행, 여정; 여행하다", pos: "n./v.", phonetic: "/ˈdʒɜːrni/", example: "Your exciting journey to 3,000 words!" },
  "joyous": { meaning: "아주 기쁜, 즐거운", pos: "a.", phonetic: "/ˈdʒɔɪəs/", example: "A joyous celebration of learning triumphs." },
  "judge": { meaning: "판단하다; 판사, 심판", pos: "v./n.", phonetic: "/dʒʌdʒ/", example: "Never judge a book by its cover." },
  "judgment": { meaning: "판단, 판결, 판단력", pos: "n.", phonetic: "/ˈdʒʌdʒmənt/", example: "Exercise sound moral and critical judgment." },
  "judicial": { meaning: "사법의, 재판의", pos: "a.", phonetic: "/dʒuˈdɪʃl/", example: "The fair and independent judicial system." },
  "juggle": { meaning: "저글링하다, 곡예하듯 처리하다", pos: "v.", phonetic: "/ˈdʒʌɡl/", example: "Juggle study, sports, and hobbies well." },
  "juice": { meaning: "주스, 과즙", pos: "n.", phonetic: "/dʒuːs/", example: "Freshly squeezed orange juice." },
  "juice bar": { meaning: "생과일 주스 전문점", pos: "n.", phonetic: "/ˈdʒuːs bɑːr/", example: "Order freshly pressed kale-apple juice at the juice bar." },
  "jumbo size": { meaning: "특대형 사이즈, 점보 사이즈", pos: "n.", phonetic: "/ˈdʒʌmboʊ saɪz/", example: "Upgrade popcorn to jumbo size at the cinema." },
  "jump": { meaning: "뛰다, 점프하다; 도약", pos: "v./n.", phonetic: "/dʒʌmp/", example: "Jump for joy after winning." },
  "justice": { meaning: "정의, 공정, 사법", pos: "n.", phonetic: "/ˈdʒʌstɪs/", example: "Uphold peace and social justice." },
  "justify": { meaning: "정당화하다, 해명하다", pos: "v.", phonetic: "/ˈdʒʌstɪfaɪ/", example: "Justify your answer with textual evidence." },
  "juvenile": { meaning: "청소년의; 청소년", pos: "a./n.", phonetic: "/ˈdʒuːvənl/", example: "Support juvenile literature reading." },
  "kale salad": { meaning: "케일 샐러드", pos: "n.", phonetic: "/ˈkeɪl ˈsæləd/", example: "Toss crunchy kale salad with lemon vinaigrette." },
  "kayaking": { meaning: "카약 타기", pos: "n.", phonetic: "/ˈkaɪækɪŋ/", example: "Go sea kayaking around the rocky coastal caves." },
  "kebab": { meaning: "케밥", pos: "n.", phonetic: "/kɪˈbɑːb/", example: "Order grilled chicken skewers wrapped in pita kebab." },
  "keen": { meaning: "열심인, 예리한, 치열한", pos: "a.", phonetic: "/kiːn/", example: "Have a keen interest in English idioms." },
  "ketchup": { meaning: "케첩", pos: "n.", phonetic: "/ˈketʃəp/", example: "Dip crispy fries in sweet tomato ketchup." },
  "key": { meaning: "열쇠, 비결, 핵심; 핵심적인", pos: "n./a.", phonetic: "/kiː/", example: "Practice is key to language acquisition." },
  "keycard": { meaning: "카드키, 전자 열쇠", pos: "n.", phonetic: "/ˈkiːkɑːrd/", example: "Insert your magnetic keycard to activate room lights." },
  "keychain": { meaning: "열쇠고리, 키링", pos: "n.", phonetic: "/ˈkiːtʃeɪn/", example: "Buy an Eiffel Tower souvenir keychain." },
  "kick": { meaning: "차다, 발로 차다; 발차기", pos: "v./n.", phonetic: "/kɪk/", example: "Kick the soccer ball into the net." },
  "kid": { meaning: "아이, 어린이; 농담하다", pos: "n./v.", phonetic: "/kɪd/", example: "Kids love playing outdoors." },
  "kill": { meaning: "죽이다, 없애다", pos: "v.", phonetic: "/kɪl/", example: "Don't kill time with endless gaming." },
  "kind": { meaning: "친절한; 종류, 유형", pos: "a./n.", phonetic: "/kaɪnd/", example: "Be kind and helpful to others." },
  "king": { meaning: "왕, 국왕", pos: "n.", phonetic: "/kɪŋ/", example: "King Sejong created the Korean alphabet Hangul." },
  "kingdom": { meaning: "왕국, 분야", pos: "n.", phonetic: "/ˈkɪŋdəm/", example: "Explore the animal kingdom." },
  "kinship": { meaning: "친족 관계, 유대감", pos: "n.", phonetic: "/ˈkɪnʃɪp/", example: "Feel a warm kinship with fellow learners." },
  "kiosk": { meaning: "키오스크, 무인 주문기", pos: "n.", phonetic: "/ˈkiːɑːsk/", example: "Order your burger and drinks via the touchscreen kiosk." },
  "kitchen": { meaning: "부엌, 주방", pos: "n.", phonetic: "/ˈkɪtʃɪn/", example: "Cook delicious meals in the kitchen." },
  "kitchen basket": { meaning: "kitchen basket (일상·여행 표현)", pos: "n.", phonetic: "/kitchen basket/", example: "Enjoy the wonderful kitchen basket during your trip." },
  "kitchen booth": { meaning: "kitchen booth (일상·여행 표현)", pos: "n.", phonetic: "/kitchen booth/", example: "Enjoy the wonderful kitchen booth during your trip." },
  "kitchen breeze": { meaning: "kitchen breeze (일상·여행 표현)", pos: "n.", phonetic: "/kitchen breeze/", example: "Enjoy the wonderful kitchen breeze during your trip." },
  "kitchen buffet": { meaning: "kitchen buffet (일상·여행 표현)", pos: "n.", phonetic: "/kitchen buffet/", example: "Enjoy the wonderful kitchen buffet during your trip." },
  "kitchen cafe": { meaning: "kitchen cafe (일상·여행 표현)", pos: "n.", phonetic: "/kitchen cafe/", example: "Enjoy the wonderful kitchen cafe during your trip." },
  "kitchen card": { meaning: "kitchen card (일상·여행 표현)", pos: "n.", phonetic: "/kitchen card/", example: "Enjoy the wonderful kitchen card during your trip." },
  "kitchen corner": { meaning: "kitchen corner (일상·여행 표현)", pos: "n.", phonetic: "/kitchen corner/", example: "Enjoy the wonderful kitchen corner during your trip." },
  "kitchen counter": { meaning: "kitchen counter (일상·여행 표현)", pos: "n.", phonetic: "/kitchen counter/", example: "Enjoy the wonderful kitchen counter during your trip." },
  "kitchen deck": { meaning: "kitchen deck (일상·여행 표현)", pos: "n.", phonetic: "/kitchen deck/", example: "Enjoy the wonderful kitchen deck during your trip." },
  "kitchen express": { meaning: "kitchen express (일상·여행 표현)", pos: "n.", phonetic: "/kitchen express/", example: "Enjoy the wonderful kitchen express during your trip." },
  "kitchen fare": { meaning: "kitchen fare (일상·여행 표현)", pos: "n.", phonetic: "/kitchen fare/", example: "Enjoy the wonderful kitchen fare during your trip." },
  "kitchen guide": { meaning: "kitchen guide (일상·여행 표현)", pos: "n.", phonetic: "/kitchen guide/", example: "Enjoy the wonderful kitchen guide during your trip." },
  "kitchen kiosk": { meaning: "kitchen kiosk (일상·여행 표현)", pos: "n.", phonetic: "/kitchen kiosk/", example: "Enjoy the wonderful kitchen kiosk during your trip." },
  "kitchen line": { meaning: "kitchen line (일상·여행 표현)", pos: "n.", phonetic: "/kitchen line/", example: "Enjoy the wonderful kitchen line during your trip." },
  "kitchen lounge": { meaning: "kitchen lounge (일상·여행 표현)", pos: "n.", phonetic: "/kitchen lounge/", example: "Enjoy the wonderful kitchen lounge during your trip." },
  "kitchen market": { meaning: "kitchen market (일상·여행 표현)", pos: "n.", phonetic: "/kitchen market/", example: "Enjoy the wonderful kitchen market during your trip." },
  "kitchen pass": { meaning: "kitchen pass (일상·여행 표현)", pos: "n.", phonetic: "/kitchen pass/", example: "Enjoy the wonderful kitchen pass during your trip." },
  "kitchen platter": { meaning: "kitchen platter (일상·여행 표현)", pos: "n.", phonetic: "/kitchen platter/", example: "Enjoy the wonderful kitchen platter during your trip." },
  "kitchen room": { meaning: "kitchen room (일상·여행 표현)", pos: "n.", phonetic: "/kitchen room/", example: "Enjoy the wonderful kitchen room during your trip." },
  "kitchen shuttle": { meaning: "kitchen shuttle (일상·여행 표현)", pos: "n.", phonetic: "/kitchen shuttle/", example: "Enjoy the wonderful kitchen shuttle during your trip." },
  "kitchen special": { meaning: "kitchen special (일상·여행 표현)", pos: "n.", phonetic: "/kitchen special/", example: "Enjoy the wonderful kitchen special during your trip." },
  "kitchen spot": { meaning: "kitchen spot (일상·여행 표현)", pos: "n.", phonetic: "/kitchen spot/", example: "Enjoy the wonderful kitchen spot during your trip." },
  "kitchen station": { meaning: "kitchen station (일상·여행 표현)", pos: "n.", phonetic: "/kitchen station/", example: "Enjoy the wonderful kitchen station during your trip." },
  "kitchen suite": { meaning: "kitchen suite (일상·여행 표현)", pos: "n.", phonetic: "/kitchen suite/", example: "Enjoy the wonderful kitchen suite during your trip." },
  "kitchen table": { meaning: "주방 식탁", pos: "n.", phonetic: "/kitchen table/", example: "Enjoy the wonderful kitchen table during your trip." },
  "kitchen ticket": { meaning: "kitchen ticket (일상·여행 표현)", pos: "n.", phonetic: "/kitchen ticket/", example: "Enjoy the wonderful kitchen ticket during your trip." },
  "kitchen tour": { meaning: "kitchen tour (일상·여행 표현)", pos: "n.", phonetic: "/kitchen tour/", example: "Enjoy the wonderful kitchen tour during your trip." },
  "kitchen towel": { meaning: "행주, 키친타월", pos: "n.", phonetic: "/ˈkɪtʃɪn ˈtaʊəl/", example: "Wipe clean kitchen counters with a kitchen towel." },
  "kitchen trail": { meaning: "kitchen trail (일상·여행 표현)", pos: "n.", phonetic: "/kitchen trail/", example: "Enjoy the wonderful kitchen trail during your trip." },
  "kitchen view": { meaning: "kitchen view (일상·여행 표현)", pos: "n.", phonetic: "/kitchen view/", example: "Enjoy the wonderful kitchen view during your trip." },
  "kitchen walk": { meaning: "kitchen walk (일상·여행 표현)", pos: "n.", phonetic: "/kitchen walk/", example: "Enjoy the wonderful kitchen walk during your trip." },
  "kitchenette": { meaning: "간이 주방", pos: "n.", phonetic: "/ˌkɪtʃɪˈnet/", example: "The studio apartment includes a microwave kitchenette." },
  "knapsack": { meaning: "배낭, 냅색", pos: "n.", phonetic: "/ˈnæpsæk/", example: "Pack a lightweight canvas knapsack for picnic." },
  "knee": { meaning: "무릎", pos: "n.", phonetic: "/niː/", example: "Bend your knees while exercising." },
  "knife": { meaning: "칼, 나이프", pos: "n.", phonetic: "/naɪf/", example: "Cut bread safely with a bread knife." },
  "know": { meaning: "알다, 알고 있다", pos: "v.", phonetic: "/noʊ/", example: "Do you know the meaning of this word?" },
  "korean barbecue": { meaning: "한국식 고기구이, K-바비큐", pos: "n.", phonetic: "/kəˈriːən ˈbɑːrbɪkjuː/", example: "Grill marinated beef ribs at a Korean barbecue restaurant." },
  "label": { meaning: "라벨, 상표; 라벨을 붙이다", pos: "n./v.", phonetic: "/ˈleɪbl/", example: "Check the luggage tag label with your flight number." },
  "labor": { meaning: "노동, 근로; 힘써 일하다", pos: "n./v.", phonetic: "/ˈleɪbər/", example: "Respect all forms of manual labor." },
  "laboratory": { meaning: "실험실, 연구실", pos: "n.", phonetic: "/ˈlæbrətɔːri/", example: "Perform science tests in the laboratory." },
  "lake": { meaning: "호수", pos: "n.", phonetic: "/leɪk/", example: "Row a wooden boat across the peaceful lake." },
  "lamp": { meaning: "램프, 스탠드 등", pos: "n.", phonetic: "/læmp/", example: "Turn on the desk lamp for reading." },
  "land": { meaning: "땅, 육지, 국토; 착륙하다", pos: "n./v.", phonetic: "/lænd/", example: "The airplane landed safely." },
  "landscape": { meaning: "풍경, 경관, 조경", pos: "n.", phonetic: "/ˈlændskeɪp/", example: "Admire the scenic mountain landscape." },
  "laptop bag": { meaning: "노트북 가방", pos: "n.", phonetic: "/ˈlæptɑːp bæɡ/", example: "Cushion your computer in a padded laptop bag." },
  "large": { meaning: "큰, 넓은, 대규모의", pos: "a.", phonetic: "/lɑːrdʒ/", example: "A large vocabulary unlocks fluent reading." },
  "last": { meaning: "마지막의, 지난; 지속되다", pos: "a./v.", phonetic: "/læst/", example: "This is our last lesson for today." },
  "late": { meaning: "늦은; 늦게", pos: "a./ad.", phonetic: "/leɪt/", example: "Don't be late for your morning class." },
  "laugh": { meaning: "웃다; 웃음", pos: "v./n.", phonetic: "/læf/", example: "Laugh aloud at funny jokes." },
  "launch": { meaning: "출시하다, 시작하다, 발사하다; 출시", pos: "v./n.", phonetic: "/lɔːntʃ/", example: "Launch a new educational vocabulary website." },
  "laundromat": { meaning: "셀프 빨래방", pos: "n.", phonetic: "/ˈlɔːndrəmæt/", example: "Wash your travel laundry at the neighborhood laundromat." },
  "laundry bag": { meaning: "세탁물 주머니", pos: "n.", phonetic: "/ˈlɔːndri bæɡ/", example: "Put dirty socks into the cloth laundry bag." },
  "laundry detergent": { meaning: "세탁 세제", pos: "n.", phonetic: "/ˈlɔːndri dɪˈtɜːrdʒənt/", example: "Add liquid laundry detergent into the washing machine." },
  "layer": { meaning: "층, 겹", pos: "n.", phonetic: "/ˈleɪər/", example: "The ozone layer protects the Earth." },
  "layout": { meaning: "배치, 레이아웃, 설계", pos: "n.", phonetic: "/ˈleɪaʊt/", example: "A sleek and clean app user interface layout." },
  "layover": { meaning: "경유, 환승 대기 시간", pos: "n.", phonetic: "/ˈleɪoʊvər/", example: "We have a 4-hour layover in Singapore airport." },
  "leadership": { meaning: "지도력, 리더십", pos: "n.", phonetic: "/ˈliːdərʃɪp/", example: "Display strong leadership in team projects." },
  "leaf": { meaning: "나뭇잎, 잎", pos: "n.", phonetic: "/liːf/", example: "Green leaves absorb sunlight." },
  "learn": { meaning: "배우다, 익히다, 알게 되다", pos: "v.", phonetic: "/lɜːrn/", example: "Learn from past mistakes." },
  "leather wallet": { meaning: "가죽 지갑", pos: "n.", phonetic: "/ˈleðər ˈwɑːlɪt/", example: "Keep foreign currencies organized in a leather wallet." },
  "leave": { meaning: "떠나다, 남기다; 휴가", pos: "v./n.", phonetic: "/liːv/", example: "The bus leaves in five minutes." },
  "left": { meaning: "왼쪽의; 왼쪽으로; 남겨진", pos: "a./ad.", phonetic: "/left/", example: "Turn left at the intersection." },
  "left luggage": { meaning: "수하물 임시 보관소", pos: "n.", phonetic: "/ˌleft ˈlʌɡɪdʒ/", example: "Leave your heavy backpacks at the station left luggage office." },
  "leg": { meaning: "다리, 다리뼈", pos: "n.", phonetic: "/leɡ/", example: "Stretch your legs after long sitting." },
  "legacy": { meaning: "유산, 업적", pos: "n.", phonetic: "/ˈleɡəsi/", example: "Leave a lasting legacy of scholarship." },
  "legal": { meaning: "합법적인, 법률의", pos: "a.", phonetic: "/ˈliːɡl/", example: "Obtain professional legal advice." },
  "legend": { meaning: "전설, 전설적인 인물", pos: "n.", phonetic: "/ˈledʒənd/", example: "King Arthur and the Camelot legend." },
  "legitimate": { meaning: "정당한, 합법적인", pos: "a.", phonetic: "/lɪˈdʒɪtɪmət/", example: "A legitimate and valid question." },
  "leisure": { meaning: "여가, 레저, 한가함", pos: "n.", phonetic: "/ˈliːʒər/", example: "Read good books during weekend leisure." },
  "lemonade": { meaning: "레모네이드", pos: "n.", phonetic: "/ˌleməˈneɪd/", example: "Drink ice-cold freshly squeezed lemonade on the beach." },
  "lesson": { meaning: "수업, 교훈", pos: "n.", phonetic: "/ˈlesn/", example: "Review today's English lesson." },
  "letter": { meaning: "편지, 글자, 문자", pos: "n.", phonetic: "/ˈletər/", example: "Write a heartfelt thank-you letter." },
  "lettuce": { meaning: "양상추, 상추", pos: "n.", phonetic: "/ˈletɪs/", example: "Layer crisp green lettuce in your club sandwich." },
  "liberal": { meaning: "자유로운, 너그러운, 인문학의", pos: "a.", phonetic: "/ˈlɪbərəl/", example: "Study liberal arts and sciences." },
  "liberate": { meaning: "해방하다, 자유롭게 하다", pos: "v.", phonetic: "/ˈlɪbəreɪt/", example: "Knowledge liberates minds from prejudice." },
  "liberty": { meaning: "자유, 해방", pos: "n.", phonetic: "/ˈlɪbərti/", example: "Statue of Liberty represents freedom." },
  "library": { meaning: "도서관", pos: "n.", phonetic: "/ˈlaɪbreri/", example: "Read quiet books in the public library." },
  "lie": { meaning: "눕다, 놓여 있다; 거짓말하다", pos: "v./n.", phonetic: "/laɪ/", example: "Never tell a lie to your friends." },
  "life jacket": { meaning: "구명조끼", pos: "n.", phonetic: "/ˈlaɪf dʒækɪt/", example: "Fasten your life jacket securely before boarding the speedboat." },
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
  "lip balm": { meaning: "립밤, 입술보호제", pos: "n.", phonetic: "/ˈlɪp bɑːm/", example: "Moisturize dry cracked lips with organic lip balm." },
  "lip gloss": { meaning: "립글로스", pos: "n.", phonetic: "/ˈlɪp ɡlɔːs/", example: "Add shiny pink tint with moisturizing lip gloss." },
  "lipstick": { meaning: "립스틱", pos: "n.", phonetic: "/ˈlɪpstɪk/", example: "She touched up her red lipstick before entering the banquet." },
  "list": { meaning: "목록, 명단; 열거하다", pos: "n./v.", phonetic: "/lɪst/", example: "Make a list of words to review." },
  "listen": { meaning: "듣다, 귀를 기울이다", pos: "v.", phonetic: "/ˈlɪsn/", example: "Listen carefully to the audio pronunciation." },
  "literacy": { meaning: "문해력, 읽고 쓰는 능력", pos: "n.", phonetic: "/ˈlɪtərəsi/", example: "Promote digital and language literacy." },
  "literal": { meaning: "문자 그대로의, 직역의", pos: "a.", phonetic: "/ˈlɪtərəl/", example: "Understand both literal and figurative meanings." },
  "literature": { meaning: "문학, 문헌", pos: "n.", phonetic: "/ˈlɪtərətʃər/", example: "Korean and English classic literature." },
  "little": { meaning: "작은, 어린, 약간의", pos: "a./ad.", phonetic: "/ˈlɪtl/", example: "Little by little, you master English." },
  "live": { meaning: "살다, 거주하다; 살아있는", pos: "v./a.", phonetic: "/lɪv/", example: "Live happily with your family." },
  "lively": { meaning: "활기찬, 생생한", pos: "a.", phonetic: "/ˈlaɪvli/", example: "Engage in a lively classroom debate." },
  "lobby bar": { meaning: "호텔 로비 라운지 바", pos: "n.", phonetic: "/ˈlɑːbi bɑːr/", example: "Meet business clients for drinks at the hotel lobby bar." },
  "lobster roll": { meaning: "랍스터 롤 (바닷가재 샌드위치)", pos: "n.", phonetic: "/ˈlɑːbstər roʊl/", example: "Enjoy a warm buttery Maine lobster roll by the wharf." },
  "local delicacy": { meaning: "지역 특산 요리", pos: "n.", phonetic: "/ˈloʊkl ˈdelɪkəsi/", example: "Sample local delicacies at the night street market." },
  "local guide": { meaning: "현지 가이드", pos: "n.", phonetic: "/ˈloʊkl ɡaɪd/", example: "Hire a knowledgeable local guide to explore hidden alleys." },
  "locker room": { meaning: "라커룸, 탈의실", pos: "n.", phonetic: "/ˈlɑːkər ruːm/", example: "Store bags in assigned lockers inside the locker room." },
  "logic": { meaning: "논리, 이치, 타당성", pos: "n.", phonetic: "/ˈlɑːdʒɪk/", example: "Follow strict deductive logic." },
  "logical": { meaning: "논리적인, 타당한", pos: "a.", phonetic: "/ˈlɑːdʒɪkl/", example: "Present logical and organized arguments." },
  "logistics": { meaning: "물류, 실행 계획", pos: "n.", phonetic: "/ləˈdʒɪstɪks/", example: "Coordinate school festival event logistics." },
  "long": { meaning: "긴, 오래; 갈망하다", pos: "a./ad./v.", phonetic: "/lɔːŋ/", example: "Take a long refreshing walk." },
  "long black": { meaning: "롱 블랙 (호주식 아메리카노)", pos: "n.", phonetic: "/ˌlɔːŋ ˈblæk/", example: "Sip a rich aromatic double shot long black." },
  "longevity": { meaning: "장수, 오랜 지속", pos: "n.", phonetic: "/lɔːnˈdʒevəti/", example: "Healthy habits promote lifelong longevity." },
  "look": { meaning: "보다, 바라보다, ~처럼 보이다; 외모", pos: "v./n.", phonetic: "/lʊk/", example: "Look at the colorful picture." },
  "lose": { meaning: "잃다, 패배하다, 지다", pos: "v.", phonetic: "/luːz/", example: "Never lose courage during challenges." },
  "lost and found": { meaning: "분실물 센터", pos: "n.", phonetic: "/ˌlɔːst ən ˈfaʊnd/", example: "Inquire about misplaced umbrellas at the lost and found." },
  "love": { meaning: "사랑하다; 사랑, 애정", pos: "v./n.", phonetic: "/lʌv/", example: "Love learning and love life." },
  "low": { meaning: "낮은, 적은; 낮게", pos: "a./ad.", phonetic: "/loʊ/", example: "Prices are very low this week." },
  "loyal": { meaning: "충실한, 충성스러운", pos: "a.", phonetic: "/ˈlɔɪəl/", example: "A loyal friend through thick and thin." },
  "loyalty": { meaning: "충성, 충실, 의리", pos: "n.", phonetic: "/ˈlɔɪəlti/", example: "Value student loyalty and dedication." },
  "lucid": { meaning: "명쾌한, 명료한", pos: "a.", phonetic: "/ˈluːsɪd/", example: "A lucid explanation of complex grammar." },
  "lucrative": { meaning: "수익성이 좋은, 유리한", pos: "a.", phonetic: "/ˈluːkrətɪv/", example: "Develop valuable and lucrative career skills." },
  "luggage cart": { meaning: "수하물 카트, 짐 카트", pos: "n.", phonetic: "/ˈlʌɡɪdʒ kɑːrt/", example: "Load three heavy suitcases onto an airport luggage cart." },
  "luggage rack": { meaning: "짐 선반, 수하물 보관대", pos: "n.", phonetic: "/ˈlʌɡɪdʒ ræk/", example: "Place carry-on bags onto the overhead luggage rack." },
  "luggage tag": { meaning: "수하물 네임택, 짐 꼬리표", pos: "n.", phonetic: "/ˈlʌɡɪdʒ tæɡ/", example: "Write your phone number clearly on your luggage tag." },
  "luminous": { meaning: "빛나는, 선명한", pos: "a.", phonetic: "/ˈluːmɪnəs/", example: "The luminous moon on clear nights." },
  "lunch": { meaning: "점심, 점심 식사", pos: "n.", phonetic: "/lʌntʃ/", example: "Eat a delicious and healthy lunch." },
  "lunch basket": { meaning: "lunch basket (일상·여행 표현)", pos: "n.", phonetic: "/lunch basket/", example: "Enjoy the wonderful lunch basket during your trip." },
  "lunch booth": { meaning: "lunch booth (일상·여행 표현)", pos: "n.", phonetic: "/lunch booth/", example: "Enjoy the wonderful lunch booth during your trip." },
  "lunch box": { meaning: "도시락", pos: "n.", phonetic: "/ˈlʌntʃ bɑːks/", example: "Pack a healthy sandwich lunch box for the picnic." },
  "lunch breeze": { meaning: "lunch breeze (일상·여행 표현)", pos: "n.", phonetic: "/lunch breeze/", example: "Enjoy the wonderful lunch breeze during your trip." },
  "lunch buffet": { meaning: "점심 뷔페", pos: "n.", phonetic: "/ˈlʌntʃ bəˈfeɪ/", example: "Enjoy pasta and salad at the weekday lunch buffet." },
  "lunch cafe": { meaning: "lunch cafe (일상·여행 표현)", pos: "n.", phonetic: "/lunch cafe/", example: "Enjoy the wonderful lunch cafe during your trip." },
  "lunch card": { meaning: "lunch card (일상·여행 표현)", pos: "n.", phonetic: "/lunch card/", example: "Enjoy the wonderful lunch card during your trip." },
  "lunch corner": { meaning: "lunch corner (일상·여행 표현)", pos: "n.", phonetic: "/lunch corner/", example: "Enjoy the wonderful lunch corner during your trip." },
  "lunch counter": { meaning: "lunch counter (일상·여행 표현)", pos: "n.", phonetic: "/lunch counter/", example: "Enjoy the wonderful lunch counter during your trip." },
  "lunch deck": { meaning: "lunch deck (일상·여행 표현)", pos: "n.", phonetic: "/lunch deck/", example: "Enjoy the wonderful lunch deck during your trip." },
  "lunch express": { meaning: "lunch express (일상·여행 표현)", pos: "n.", phonetic: "/lunch express/", example: "Enjoy the wonderful lunch express during your trip." },
  "lunch fare": { meaning: "lunch fare (일상·여행 표현)", pos: "n.", phonetic: "/lunch fare/", example: "Enjoy the wonderful lunch fare during your trip." },
  "lunch guide": { meaning: "lunch guide (일상·여행 표현)", pos: "n.", phonetic: "/lunch guide/", example: "Enjoy the wonderful lunch guide during your trip." },
  "lunch kiosk": { meaning: "lunch kiosk (일상·여행 표현)", pos: "n.", phonetic: "/lunch kiosk/", example: "Enjoy the wonderful lunch kiosk during your trip." },
  "lunch line": { meaning: "lunch line (일상·여행 표현)", pos: "n.", phonetic: "/lunch line/", example: "Enjoy the wonderful lunch line during your trip." },
  "lunch lounge": { meaning: "lunch lounge (일상·여행 표현)", pos: "n.", phonetic: "/lunch lounge/", example: "Enjoy the wonderful lunch lounge during your trip." },
  "lunch market": { meaning: "lunch market (일상·여행 표현)", pos: "n.", phonetic: "/lunch market/", example: "Enjoy the wonderful lunch market during your trip." },
  "lunch pass": { meaning: "lunch pass (일상·여행 표현)", pos: "n.", phonetic: "/lunch pass/", example: "Enjoy the wonderful lunch pass during your trip." },
  "lunch platter": { meaning: "lunch platter (일상·여행 표현)", pos: "n.", phonetic: "/lunch platter/", example: "Enjoy the wonderful lunch platter during your trip." },
  "lunch room": { meaning: "lunch room (일상·여행 표현)", pos: "n.", phonetic: "/lunch room/", example: "Enjoy the wonderful lunch room during your trip." },
  "lunch shuttle": { meaning: "lunch shuttle (일상·여행 표현)", pos: "n.", phonetic: "/lunch shuttle/", example: "Enjoy the wonderful lunch shuttle during your trip." },
  "lunch special": { meaning: "점심 특선 메뉴", pos: "n.", phonetic: "/lunch special/", example: "Enjoy the wonderful lunch special during your trip." },
  "lunch spot": { meaning: "lunch spot (일상·여행 표현)", pos: "n.", phonetic: "/lunch spot/", example: "Enjoy the wonderful lunch spot during your trip." },
  "lunch station": { meaning: "lunch station (일상·여행 표현)", pos: "n.", phonetic: "/lunch station/", example: "Enjoy the wonderful lunch station during your trip." },
  "lunch suite": { meaning: "lunch suite (일상·여행 표현)", pos: "n.", phonetic: "/lunch suite/", example: "Enjoy the wonderful lunch suite during your trip." },
  "lunch table": { meaning: "lunch table (일상·여행 표현)", pos: "n.", phonetic: "/lunch table/", example: "Enjoy the wonderful lunch table during your trip." },
  "lunch ticket": { meaning: "lunch ticket (일상·여행 표현)", pos: "n.", phonetic: "/lunch ticket/", example: "Enjoy the wonderful lunch ticket during your trip." },
  "lunch tour": { meaning: "lunch tour (일상·여행 표현)", pos: "n.", phonetic: "/lunch tour/", example: "Enjoy the wonderful lunch tour during your trip." },
  "lunch trail": { meaning: "lunch trail (일상·여행 표현)", pos: "n.", phonetic: "/lunch trail/", example: "Enjoy the wonderful lunch trail during your trip." },
  "lunch view": { meaning: "lunch view (일상·여행 표현)", pos: "n.", phonetic: "/lunch view/", example: "Enjoy the wonderful lunch view during your trip." },
  "lunch walk": { meaning: "lunch walk (일상·여행 표현)", pos: "n.", phonetic: "/lunch walk/", example: "Enjoy the wonderful lunch walk during your trip." },
  "luxury": { meaning: "사치, 호화로움; 고급의", pos: "n./a.", phonetic: "/ˈlʌkʃəri/", example: "Time to read quietly is a true luxury." },
  "lyrical": { meaning: "서정적인, 아름다운", pos: "a.", phonetic: "/ˈlɪrɪkl/", example: "A lyrical and touching English poem." },
  "macaron": { meaning: "마카롱", pos: "n.", phonetic: "/ˌmækəˈroʊn/", example: "Box colorful strawberry and vanilla French macarons." },
  "macchiato": { meaning: "마키아토 커피", pos: "n.", phonetic: "/ˌmɑːkiˈɑːtoʊ/", example: "Order a caramel macchiato with extra espresso shot." },
  "magic": { meaning: "마법, 요술; 마법의", pos: "n./a.", phonetic: "/ˈmædʒɪk/", example: "The magician showed exciting magic tricks." },
  "magnificent": { meaning: "웅장한, 당당한, 훌륭한", pos: "a.", phonetic: "/mæɡˈnɪfɪsnt/", example: "A magnificent 3,000 vocabulary achievement." },
  "magnitude": { meaning: "규모, 중요도, 진도", pos: "n.", phonetic: "/ˈmæɡnɪtuːd/", example: "Measure earthquake seismic magnitude." },
  "mail": { meaning: "우편, 편지; 우편을 보내다", pos: "n./v.", phonetic: "/meɪl/", example: "Check your email inbox daily." },
  "main course": { meaning: "메인 요리, 주 요리", pos: "n.", phonetic: "/ˌmeɪn ˈkɔːrs/", example: "Choose between ribeye steak or grilled salmon for the main course." },
  "maintain": { meaning: "유지하다, 관리하다, 주장하다", pos: "v.", phonetic: "/meɪnˈteɪn/", example: "Maintain regular daily study hours." },
  "majestic": { meaning: "위엄 있는, 웅대한", pos: "a.", phonetic: "/məˈdʒestɪk/", example: "Majestic snow-capped mountain peaks." },
  "major": { meaning: "주요한, 중대한; 전공", pos: "a./n.", phonetic: "/ˈmeɪdʒər/", example: "This is a major achievement." },
  "majority": { meaning: "다수, 과반수", pos: "n.", phonetic: "/məˈdʒɔːrəti/", example: "The vast majority of students passed." },
  "make": { meaning: "만들다, 창조하다, ~하게 하다", pos: "v.", phonetic: "/meɪk/", example: "Make good habits for study." },
  "make-up artist": { meaning: "메이크업 아티스트", pos: "n.", phonetic: "/ˈmeɪk ʌp ˈɑːrtɪst/", example: "The bridal make-up artist created a radiant natural look." },
  "man": { meaning: "남자, 사람, 인류", pos: "n.", phonetic: "/mæn/", example: "The kind man helped the lost puppy." },
  "manage": { meaning: "관리하다, 경영하다, 간신히 해내다", pos: "v.", phonetic: "/ˈmænɪdʒ/", example: "Manage your study schedule efficiently." },
  "mango juice": { meaning: "망고 주스", pos: "n.", phonetic: "/ˈmæŋɡoʊ dʒuːs/", example: "Sip sweet chilled tropical mango juice." },
  "manicure": { meaning: "매니큐어, 손톱 손질", pos: "n.", phonetic: "/ˈmænɪkjʊr/", example: "Get a gel nail manicure at the beauty spa." },
  "manifest": { meaning: "명백히 나타내다; 명백한", pos: "v./a.", phonetic: "/ˈmænɪfest/", example: "Genius manifests in hard work." },
  "manipulate": { meaning: "조작하다, 교묘하게 다루다", pos: "v.", phonetic: "/məˈnɪpjuleɪt/", example: "Manipulate figures to fit hypotheses." },
  "mankind": { meaning: "인류, 인간", pos: "n.", phonetic: "/mænˈkaɪnd/", example: "Scientific progress benefits all mankind." },
  "manner": { meaning: "방식, 태도; (복수) 예의범절", pos: "n.", phonetic: "/ˈmænər/", example: "Polite table manners." },
  "manufacture": { meaning: "제조하다, 생산하다; 제조", pos: "v./n.", phonetic: "/ˌmænjuˈfæktʃər/", example: "Manufacture electronic components." },
  "many": { meaning: "많은, 다수의; 많은 사람들/것들", pos: "a./pron.", phonetic: "/ˈmeni/", example: "There are many new words to learn." },
  "map": { meaning: "지도, 약도; 계획하다", pos: "n./v.", phonetic: "/mæp/", example: "Look at the world map on the wall." },
  "maple syrup": { meaning: "메이플 시럽, 단풍나무 수액 시럽", pos: "n.", phonetic: "/ˈmeɪpl ˈsɪrəp/", example: "Pour 100% pure Canadian maple syrup over pancakes." },
  "margherita pizza": { meaning: "마르게리타 피자", pos: "n.", phonetic: "/ˌmɑːrɡəˈriːtə ˈpiːtsə/", example: "Bake traditional margherita pizza with mozzarella and basil." },
  "margin": { meaning: "여백, 차이, 마진", pos: "n.", phonetic: "/ˈmɑːrdʒɪn/", example: "Take notes in the book margin." },
  "marine": { meaning: "바다의, 해양의, 해병대", pos: "a./n.", phonetic: "/məˈriːn/", example: "Protect marine ecosystems." },
  "market": { meaning: "시장, 마켓, 거래", pos: "n.", phonetic: "/ˈmɑːrkɪt/", example: "Buy fresh fruits at the traditional market." },
  "market basket": { meaning: "market basket (일상·여행 표현)", pos: "n.", phonetic: "/market basket/", example: "Enjoy the wonderful market basket during your trip." },
  "market booth": { meaning: "market booth (일상·여행 표현)", pos: "n.", phonetic: "/market booth/", example: "Enjoy the wonderful market booth during your trip." },
  "market breeze": { meaning: "market breeze (일상·여행 표현)", pos: "n.", phonetic: "/market breeze/", example: "Enjoy the wonderful market breeze during your trip." },
  "market buffet": { meaning: "market buffet (일상·여행 표현)", pos: "n.", phonetic: "/market buffet/", example: "Enjoy the wonderful market buffet during your trip." },
  "market cafe": { meaning: "market cafe (일상·여행 표현)", pos: "n.", phonetic: "/market cafe/", example: "Enjoy the wonderful market cafe during your trip." },
  "market card": { meaning: "market card (일상·여행 표현)", pos: "n.", phonetic: "/market card/", example: "Enjoy the wonderful market card during your trip." },
  "market corner": { meaning: "market corner (일상·여행 표현)", pos: "n.", phonetic: "/market corner/", example: "Enjoy the wonderful market corner during your trip." },
  "market counter": { meaning: "market counter (일상·여행 표현)", pos: "n.", phonetic: "/market counter/", example: "Enjoy the wonderful market counter during your trip." },
  "market deck": { meaning: "market deck (일상·여행 표현)", pos: "n.", phonetic: "/market deck/", example: "Enjoy the wonderful market deck during your trip." },
  "market express": { meaning: "market express (일상·여행 표현)", pos: "n.", phonetic: "/market express/", example: "Enjoy the wonderful market express during your trip." },
  "market fare": { meaning: "market fare (일상·여행 표현)", pos: "n.", phonetic: "/market fare/", example: "Enjoy the wonderful market fare during your trip." },
  "market guide": { meaning: "market guide (일상·여행 표현)", pos: "n.", phonetic: "/market guide/", example: "Enjoy the wonderful market guide during your trip." },
  "market kiosk": { meaning: "market kiosk (일상·여행 표현)", pos: "n.", phonetic: "/market kiosk/", example: "Enjoy the wonderful market kiosk during your trip." },
  "market line": { meaning: "market line (일상·여행 표현)", pos: "n.", phonetic: "/market line/", example: "Enjoy the wonderful market line during your trip." },
  "market lounge": { meaning: "market lounge (일상·여행 표현)", pos: "n.", phonetic: "/market lounge/", example: "Enjoy the wonderful market lounge during your trip." },
  "market market": { meaning: "market market (일상·여행 표현)", pos: "n.", phonetic: "/market market/", example: "Enjoy the wonderful market market during your trip." },
  "market pass": { meaning: "market pass (일상·여행 표현)", pos: "n.", phonetic: "/market pass/", example: "Enjoy the wonderful market pass during your trip." },
  "market platter": { meaning: "market platter (일상·여행 표현)", pos: "n.", phonetic: "/market platter/", example: "Enjoy the wonderful market platter during your trip." },
  "market room": { meaning: "market room (일상·여행 표현)", pos: "n.", phonetic: "/market room/", example: "Enjoy the wonderful market room during your trip." },
  "market shuttle": { meaning: "market shuttle (일상·여행 표현)", pos: "n.", phonetic: "/market shuttle/", example: "Enjoy the wonderful market shuttle during your trip." },
  "market special": { meaning: "market special (일상·여행 표현)", pos: "n.", phonetic: "/market special/", example: "Enjoy the wonderful market special during your trip." },
  "market spot": { meaning: "market spot (일상·여행 표현)", pos: "n.", phonetic: "/market spot/", example: "Enjoy the wonderful market spot during your trip." },
  "market station": { meaning: "market station (일상·여행 표현)", pos: "n.", phonetic: "/market station/", example: "Enjoy the wonderful market station during your trip." },
  "market suite": { meaning: "market suite (일상·여행 표현)", pos: "n.", phonetic: "/market suite/", example: "Enjoy the wonderful market suite during your trip." },
  "market table": { meaning: "market table (일상·여행 표현)", pos: "n.", phonetic: "/market table/", example: "Enjoy the wonderful market table during your trip." },
  "market ticket": { meaning: "market ticket (일상·여행 표현)", pos: "n.", phonetic: "/market ticket/", example: "Enjoy the wonderful market ticket during your trip." },
  "market tour": { meaning: "market tour (일상·여행 표현)", pos: "n.", phonetic: "/market tour/", example: "Enjoy the wonderful market tour during your trip." },
  "market trail": { meaning: "market trail (일상·여행 표현)", pos: "n.", phonetic: "/market trail/", example: "Enjoy the wonderful market trail during your trip." },
  "market view": { meaning: "market view (일상·여행 표현)", pos: "n.", phonetic: "/market view/", example: "Enjoy the wonderful market view during your trip." },
  "market walk": { meaning: "market walk (일상·여행 표현)", pos: "n.", phonetic: "/market walk/", example: "Enjoy the wonderful market walk during your trip." },
  "marry": { meaning: "결혼하다, 혼인시키다", pos: "v.", phonetic: "/ˈmæri/", example: "They got married in spring." },
  "marvel": { meaning: "경이로워하다; 경이, 경이로운 것", pos: "v./n.", phonetic: "/ˈmɑːrvl/", example: "Marvel at the wonders of outer space." },
  "mascara": { meaning: "마스카라", pos: "n.", phonetic: "/mæˈskærə/", example: "Apply waterproof volumizing mascara to your eyelashes." },
  "mashed potatoes": { meaning: "으깬 감자, 매시트포테이토", pos: "n.", phonetic: "/ˌmæʃt pəˈteɪtoʊz/", example: "Drizzle rich savory gravy over buttery mashed potatoes." },
  "massive": { meaning: "거대한, 대규모의, 육중한", pos: "a.", phonetic: "/ˈmæsɪv/", example: "A massive influx of tourists." },
  "masterpiece": { meaning: "걸작, 명작", pos: "n.", phonetic: "/ˈmæstərpiːs/", example: "Create a literary essay masterpiece." },
  "matcha": { meaning: "말차, 녹차 가루", pos: "n.", phonetic: "/ˈmætʃə/", example: "Whisk ceremonial Japanese matcha with hot water." },
  "material": { meaning: "물질, 재료; 물질적인", pos: "n./a.", phonetic: "/məˈtɪriəl/", example: "Use sustainable materials." },
  "math": { meaning: "수학", pos: "n.", phonetic: "/mæθ/", example: "Practice math problem solving every day." },
  "mature": { meaning: "성숙한, 다 자란; 성숙하다", pos: "a./v.", phonetic: "/məˈtʃʊr/", example: "Develop a mature philosophical perspective." },
  "maximize": { meaning: "극대화하다, 최대한 활용하다", pos: "v.", phonetic: "/ˈmæksɪmaɪz/", example: "Maximize study efficiency with VocaQuest." },
  "mayonnaise": { meaning: "마요네즈", pos: "n.", phonetic: "/ˈmeɪəneɪz/", example: "Spread creamy mayonnaise on toasted sandwich bread." },
  "meal": { meaning: "식사, 한 끼", pos: "n.", phonetic: "/miːl/", example: "Eat three healthy meals a day." },
  "meaning": { meaning: "의미, 뜻, 취지, 중요성", pos: "n.", phonetic: "/ˈmiːnɪŋ/", example: "Understand the deep meaning of the passage." },
  "meanwhile": { meaning: "그동안에, 한편", pos: "ad.", phonetic: "/ˈmiːnwaɪl/", example: "Meanwhile, the other team practiced." },
  "measure": { meaning: "측정하다; 조치, 수단", pos: "v./n.", phonetic: "/ˈmeʒər/", example: "Take prompt safety measures." },
  "meat": { meaning: "고기, 육류", pos: "n.", phonetic: "/miːt/", example: "Cook fresh meat for dinner." },
  "meatball": { meaning: "미트볼, 고기 완자", pos: "n.", phonetic: "/ˈmiːtbɔːl/", example: "Serve Italian spaghetti with juicy homemade meatballs." },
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
  "menu item": { meaning: "메뉴 항목, 요리 메뉴", pos: "n.", phonetic: "/ˈmenjuː ˈaɪtəm/", example: "The grilled seafood platter is our most popular menu item." },
  "merchandise": { meaning: "상품, 물품; 매매하다", pos: "n./v.", phonetic: "/ˈmɜːrtʃəndaɪs/", example: "Buy quality school merchandise." },
  "mercy": { meaning: "자비, 인정", pos: "n.", phonetic: "/ˈmɜːrsi/", example: "Show mercy to the unfortunate." },
  "merely": { meaning: "단지, 다만", pos: "ad.", phonetic: "/ˈmɪrli/", example: "He is merely stating the facts." },
  "merge": { meaning: "병합하다, 통합하다, 합치다", pos: "v.", phonetic: "/mɜːrdʒ/", example: "Merge vocabulary decks seamlessly." },
  "merit": { meaning: "장점, 가치, 공로", pos: "n.", phonetic: "/ˈmerɪt/", example: "Evaluate essays on their own merits." },
  "metabolism": { meaning: "신진대사, 대사 작용", pos: "n.", phonetic: "/məˈtæbəlɪzəm/", example: "Physical exercise boosts cellular metabolism." },
  "metaphor": { meaning: "은유, 비유", pos: "n.", phonetic: "/ˈmetəfɔːr/", example: "'Time is a river' is a famous metaphor." },
  "method": { meaning: "방법, 방식, 체계성", pos: "n.", phonetic: "/ˈmeθəd/", example: "A scientific research method." },
  "methodology": { meaning: "방법론", pos: "n.", phonetic: "/ˌmeθəˈdɑːlədʒi/", example: "Apply proven scientific study methodologies." },
  "metro station": { meaning: "지하철역", pos: "n.", phonetic: "/ˈmetroʊ ˈsteɪʃn/", example: "Meet right outside exit 3 of the central metro station." },
  "microfiber towel": { meaning: "극세사 타월", pos: "n.", phonetic: "/ˈmaɪkroʊfaɪbər ˈtaʊəl/", example: "Pack a quick-drying microfiber towel for hostel trips." },
  "middle": { meaning: "중간의, 중앙의; 한가운데", pos: "a./n.", phonetic: "/ˈmɪdl/", example: "He is a diligent middle school student." },
  "migrate": { meaning: "이주하다, 이동하다", pos: "v.", phonetic: "/ˈmaɪɡreɪt/", example: "Swallows migrate south before winter." },
  "mild": { meaning: "온화한, 순한, 부드러운", pos: "a.", phonetic: "/maɪld/", example: "Enjoy mild spring weather." },
  "milestone": { meaning: "이정표, 획기적인 사건", pos: "n.", phonetic: "/ˈmaɪlstoʊn/", example: "Reaching 3,000 words is an epic milestone!" },
  "military": { meaning: "군사의, 군대의; 군대", pos: "a./n.", phonetic: "/ˈmɪlɪteri/", example: "Military defense strategies." },
  "milk": { meaning: "우유; 젖을 짜다", pos: "n./v.", phonetic: "/mɪlk/", example: "Drink a glass of warm milk." },
  "mineral water": { meaning: "미네랄 워터, 광천수", pos: "n.", phonetic: "/ˈmɪnərəl ˈwɔːtər/", example: "Order a bottle of chilled sparkling mineral water." },
  "minimal": { meaning: "최소의, 극소의", pos: "a.", phonetic: "/ˈmɪnɪml/", example: "Keep disruption to a minimal level." },
  "minimize": { meaning: "최소화하다, 축소하다", pos: "v.", phonetic: "/ˈmɪnɪmaɪz/", example: "Minimize grammatical mistakes." },
  "minor": { meaning: "사소한, 소수의; 미성년자, 부전공", pos: "a./n.", phonetic: "/ˈmaɪnər/", example: "Correct minor punctuation flaws." },
  "mint tea": { meaning: "민트 차, 박하차", pos: "n.", phonetic: "/ˈmɪnt tiː/", example: "Sip soothing fresh Moroccan mint tea after dinner." },
  "minute": { meaning: "분(시간), 순간; 아주 작은", pos: "n./a.", phonetic: "/ˈmɪnɪt/", example: "Wait for five minutes." },
  "miracle": { meaning: "기적, 경이", pos: "n.", phonetic: "/ˈmɪrəkl/", example: "Hard work creates miracles." },
  "mirror": { meaning: "거울; 반영하다", pos: "n./v.", phonetic: "/ˈmɪrər/", example: "Look at yourself in the mirror and smile." },
  "misery": { meaning: "고통, 비참함, 빈곤", pos: "n.", phonetic: "/ˈmɪzəri/", example: "Relieve human poverty and misery." },
  "mislead": { meaning: "오도하다, 잘못 인도하다", pos: "v.", phonetic: "/ˌmɪsˈliːd/", example: "Misleading advertisements." },
  "miss": { meaning: "놓치다, 그리워하다", pos: "v.", phonetic: "/mɪs/", example: "Hurry up or you will miss the school bus." },
  "mission": { meaning: "임무, 사명, 전도", pos: "n.", phonetic: "/ˈmɪʃn/", example: "Our mission is educational excellence." },
  "mistake": { meaning: "실수, 잘못; 오해하다", pos: "n./v.", phonetic: "/mɪˈsteɪk/", example: "Learn and grow from your mistakes." },
  "mittens": { meaning: "벙어리장갑", pos: "n.", phonetic: "/ˈmɪtnz/", example: "Keep your fingers cozy inside fleece-lined mittens." },
  "mode": { meaning: "방식, 모드, 형태, 유행", pos: "n.", phonetic: "/moʊd/", example: "Switch to dark mode in the settings." },
  "moderate": { meaning: "적당한, 온건한; 누그러뜨리다", pos: "a./v.", phonetic: "/ˈmɑːdərət/", example: "Maintain moderate physical exercise." },
  "modern": { meaning: "현대의, 근대의, 최신의", pos: "a.", phonetic: "/ˈmɑːdərn/", example: "Modern digital technology." },
  "modify": { meaning: "수정하다, 변경하다, 수식하다", pos: "v.", phonetic: "/ˈmɑːdɪfaɪ/", example: "Modify the sentence for clarity." },
  "moisture": { meaning: "수분, 습기", pos: "n.", phonetic: "/ˈmɔɪstʃər/", example: "Plants absorb soil moisture." },
  "moisturizer": { meaning: "보습제, 수분 로션", pos: "n.", phonetic: "/ˈmɔɪstʃəraɪzər/", example: "Apply gentle facial moisturizer daily against dry weather." },
  "money": { meaning: "돈, 화폐, 재물", pos: "n.", phonetic: "/ˈmʌni/", example: "Save money wisely for the future." },
  "money belt": { meaning: "머니벨트, 복대형 지갑", pos: "n.", phonetic: "/ˈmʌni belt/", example: "Wear a hidden money belt to protect cash from pickpockets." },
  "monitor": { meaning: "감시하다, 관찰하다; 모니터", pos: "v./n.", phonetic: "/ˈmɑːnɪtər/", example: "Monitor heart rates during exercise." },
  "monkey": { meaning: "원숭이", pos: "n.", phonetic: "/ˈmʌŋki/", example: "Monkeys climb trees quickly." },
  "monopoly": { meaning: "독점, 독점권", pos: "n.", phonetic: "/məˈnɑːpəli/", example: "Prevent market monopoly." },
  "month": { meaning: "월, 달, 1개월", pos: "n.", phonetic: "/mʌnθ/", example: "There are twelve months in a year." },
  "monument": { meaning: "기념비, 기념물", pos: "n.", phonetic: "/ˈmɑːnjumənt/", example: "Visit historical national monuments." },
  "moon": { meaning: "달, 위성", pos: "n.", phonetic: "/muːn/", example: "The full moon shines brightly tonight." },
  "moral": { meaning: "도덕적인, 윤리의; 교훈", pos: "a./n.", phonetic: "/ˈmɔːrəl/", example: "Stories that teach moral lessons." },
  "moreover": { meaning: "게다가, 더욱이", pos: "ad.", phonetic: "/mɔːrˈoʊvər/", example: "Moreover, regular sleep enhances focus." },
  "morning": { meaning: "아침, 오전", pos: "n.", phonetic: "/ˈmɔːrnɪŋ/", example: "Good morning, everyone!" },
  "morning basket": { meaning: "morning basket (일상·여행 표현)", pos: "n.", phonetic: "/morning basket/", example: "Enjoy the wonderful morning basket during your trip." },
  "morning booth": { meaning: "morning booth (일상·여행 표현)", pos: "n.", phonetic: "/morning booth/", example: "Enjoy the wonderful morning booth during your trip." },
  "morning breeze": { meaning: "morning breeze (일상·여행 표현)", pos: "n.", phonetic: "/morning breeze/", example: "Enjoy the wonderful morning breeze during your trip." },
  "morning buffet": { meaning: "morning buffet (일상·여행 표현)", pos: "n.", phonetic: "/morning buffet/", example: "Enjoy the wonderful morning buffet during your trip." },
  "morning cafe": { meaning: "morning cafe (일상·여행 표현)", pos: "n.", phonetic: "/morning cafe/", example: "Enjoy the wonderful morning cafe during your trip." },
  "morning card": { meaning: "morning card (일상·여행 표현)", pos: "n.", phonetic: "/morning card/", example: "Enjoy the wonderful morning card during your trip." },
  "morning corner": { meaning: "morning corner (일상·여행 표현)", pos: "n.", phonetic: "/morning corner/", example: "Enjoy the wonderful morning corner during your trip." },
  "morning counter": { meaning: "morning counter (일상·여행 표현)", pos: "n.", phonetic: "/morning counter/", example: "Enjoy the wonderful morning counter during your trip." },
  "morning deck": { meaning: "morning deck (일상·여행 표현)", pos: "n.", phonetic: "/morning deck/", example: "Enjoy the wonderful morning deck during your trip." },
  "morning express": { meaning: "morning express (일상·여행 표현)", pos: "n.", phonetic: "/morning express/", example: "Enjoy the wonderful morning express during your trip." },
  "morning fare": { meaning: "morning fare (일상·여행 표현)", pos: "n.", phonetic: "/morning fare/", example: "Enjoy the wonderful morning fare during your trip." },
  "morning glory": { meaning: "모닝글로리 (공심채 볶음)", pos: "n.", phonetic: "/ˌmɔːrnɪŋ ˈɡlɔːri/", example: "Order stir-fried garlic morning glory greens with rice." },
  "morning guide": { meaning: "morning guide (일상·여행 표현)", pos: "n.", phonetic: "/morning guide/", example: "Enjoy the wonderful morning guide during your trip." },
  "morning kiosk": { meaning: "morning kiosk (일상·여행 표현)", pos: "n.", phonetic: "/morning kiosk/", example: "Enjoy the wonderful morning kiosk during your trip." },
  "morning line": { meaning: "morning line (일상·여행 표현)", pos: "n.", phonetic: "/morning line/", example: "Enjoy the wonderful morning line during your trip." },
  "morning lounge": { meaning: "morning lounge (일상·여행 표현)", pos: "n.", phonetic: "/morning lounge/", example: "Enjoy the wonderful morning lounge during your trip." },
  "morning market": { meaning: "morning market (일상·여행 표현)", pos: "n.", phonetic: "/morning market/", example: "Enjoy the wonderful morning market during your trip." },
  "morning pass": { meaning: "morning pass (일상·여행 표현)", pos: "n.", phonetic: "/morning pass/", example: "Enjoy the wonderful morning pass during your trip." },
  "morning platter": { meaning: "morning platter (일상·여행 표현)", pos: "n.", phonetic: "/morning platter/", example: "Enjoy the wonderful morning platter during your trip." },
  "morning room": { meaning: "morning room (일상·여행 표현)", pos: "n.", phonetic: "/morning room/", example: "Enjoy the wonderful morning room during your trip." },
  "morning shuttle": { meaning: "morning shuttle (일상·여행 표현)", pos: "n.", phonetic: "/morning shuttle/", example: "Enjoy the wonderful morning shuttle during your trip." },
  "morning special": { meaning: "morning special (일상·여행 표현)", pos: "n.", phonetic: "/morning special/", example: "Enjoy the wonderful morning special during your trip." },
  "morning spot": { meaning: "morning spot (일상·여행 표현)", pos: "n.", phonetic: "/morning spot/", example: "Enjoy the wonderful morning spot during your trip." },
  "morning station": { meaning: "morning station (일상·여행 표현)", pos: "n.", phonetic: "/morning station/", example: "Enjoy the wonderful morning station during your trip." },
  "morning suite": { meaning: "morning suite (일상·여행 표현)", pos: "n.", phonetic: "/morning suite/", example: "Enjoy the wonderful morning suite during your trip." },
  "morning table": { meaning: "morning table (일상·여행 표현)", pos: "n.", phonetic: "/morning table/", example: "Enjoy the wonderful morning table during your trip." },
  "morning ticket": { meaning: "morning ticket (일상·여행 표현)", pos: "n.", phonetic: "/morning ticket/", example: "Enjoy the wonderful morning ticket during your trip." },
  "morning tour": { meaning: "morning tour (일상·여행 표현)", pos: "n.", phonetic: "/morning tour/", example: "Enjoy the wonderful morning tour during your trip." },
  "morning trail": { meaning: "morning trail (일상·여행 표현)", pos: "n.", phonetic: "/morning trail/", example: "Enjoy the wonderful morning trail during your trip." },
  "morning view": { meaning: "morning view (일상·여행 표현)", pos: "n.", phonetic: "/morning view/", example: "Enjoy the wonderful morning view during your trip." },
  "morning walk": { meaning: "아침 산책", pos: "n.", phonetic: "/morning walk/", example: "Enjoy the wonderful morning walk during your trip." },
  "motel": { meaning: "모텔, 자동차 여행자용 숙소", pos: "n.", phonetic: "/moʊˈtel/", example: "Stop overnight at a clean roadside motel." },
  "mother": { meaning: "어머니, 엄마", pos: "n.", phonetic: "/ˈmʌðər/", example: "Mother is making warm vegetable soup." },
  "motivate": { meaning: "동기를 부여하다", pos: "v.", phonetic: "/ˈmoʊtɪveɪt/", example: "Teachers motivate students to learn." },
  "motive": { meaning: "동기, 유인", pos: "n.", phonetic: "/ˈmoʊtɪv/", example: "Examine the underlying motive." },
  "mountain": { meaning: "산, 산악", pos: "n.", phonetic: "/ˈmaʊntn/", example: "Hike up the mountain on weekends." },
  "mountain basket": { meaning: "mountain basket (일상·여행 표현)", pos: "n.", phonetic: "/mountain basket/", example: "Enjoy the wonderful mountain basket during your trip." },
  "mountain booth": { meaning: "mountain booth (일상·여행 표현)", pos: "n.", phonetic: "/mountain booth/", example: "Enjoy the wonderful mountain booth during your trip." },
  "mountain breeze": { meaning: "mountain breeze (일상·여행 표현)", pos: "n.", phonetic: "/mountain breeze/", example: "Enjoy the wonderful mountain breeze during your trip." },
  "mountain buffet": { meaning: "mountain buffet (일상·여행 표현)", pos: "n.", phonetic: "/mountain buffet/", example: "Enjoy the wonderful mountain buffet during your trip." },
  "mountain cafe": { meaning: "mountain cafe (일상·여행 표현)", pos: "n.", phonetic: "/mountain cafe/", example: "Enjoy the wonderful mountain cafe during your trip." },
  "mountain card": { meaning: "mountain card (일상·여행 표현)", pos: "n.", phonetic: "/mountain card/", example: "Enjoy the wonderful mountain card during your trip." },
  "mountain corner": { meaning: "mountain corner (일상·여행 표현)", pos: "n.", phonetic: "/mountain corner/", example: "Enjoy the wonderful mountain corner during your trip." },
  "mountain counter": { meaning: "mountain counter (일상·여행 표현)", pos: "n.", phonetic: "/mountain counter/", example: "Enjoy the wonderful mountain counter during your trip." },
  "mountain deck": { meaning: "mountain deck (일상·여행 표현)", pos: "n.", phonetic: "/mountain deck/", example: "Enjoy the wonderful mountain deck during your trip." },
  "mountain express": { meaning: "mountain express (일상·여행 표현)", pos: "n.", phonetic: "/mountain express/", example: "Enjoy the wonderful mountain express during your trip." },
  "mountain fare": { meaning: "mountain fare (일상·여행 표현)", pos: "n.", phonetic: "/mountain fare/", example: "Enjoy the wonderful mountain fare during your trip." },
  "mountain guide": { meaning: "mountain guide (일상·여행 표현)", pos: "n.", phonetic: "/mountain guide/", example: "Enjoy the wonderful mountain guide during your trip." },
  "mountain kiosk": { meaning: "mountain kiosk (일상·여행 표현)", pos: "n.", phonetic: "/mountain kiosk/", example: "Enjoy the wonderful mountain kiosk during your trip." },
  "mountain line": { meaning: "mountain line (일상·여행 표현)", pos: "n.", phonetic: "/mountain line/", example: "Enjoy the wonderful mountain line during your trip." },
  "mountain lounge": { meaning: "mountain lounge (일상·여행 표현)", pos: "n.", phonetic: "/mountain lounge/", example: "Enjoy the wonderful mountain lounge during your trip." },
  "mountain market": { meaning: "mountain market (일상·여행 표현)", pos: "n.", phonetic: "/mountain market/", example: "Enjoy the wonderful mountain market during your trip." },
  "mountain pass": { meaning: "mountain pass (일상·여행 표현)", pos: "n.", phonetic: "/mountain pass/", example: "Enjoy the wonderful mountain pass during your trip." },
  "mountain platter": { meaning: "mountain platter (일상·여행 표현)", pos: "n.", phonetic: "/mountain platter/", example: "Enjoy the wonderful mountain platter during your trip." },
  "mountain room": { meaning: "mountain room (일상·여행 표현)", pos: "n.", phonetic: "/mountain room/", example: "Enjoy the wonderful mountain room during your trip." },
  "mountain shuttle": { meaning: "mountain shuttle (일상·여행 표현)", pos: "n.", phonetic: "/mountain shuttle/", example: "Enjoy the wonderful mountain shuttle during your trip." },
  "mountain special": { meaning: "mountain special (일상·여행 표현)", pos: "n.", phonetic: "/mountain special/", example: "Enjoy the wonderful mountain special during your trip." },
  "mountain spot": { meaning: "mountain spot (일상·여행 표현)", pos: "n.", phonetic: "/mountain spot/", example: "Enjoy the wonderful mountain spot during your trip." },
  "mountain station": { meaning: "mountain station (일상·여행 표현)", pos: "n.", phonetic: "/mountain station/", example: "Enjoy the wonderful mountain station during your trip." },
  "mountain suite": { meaning: "mountain suite (일상·여행 표현)", pos: "n.", phonetic: "/mountain suite/", example: "Enjoy the wonderful mountain suite during your trip." },
  "mountain table": { meaning: "mountain table (일상·여행 표현)", pos: "n.", phonetic: "/mountain table/", example: "Enjoy the wonderful mountain table during your trip." },
  "mountain ticket": { meaning: "mountain ticket (일상·여행 표현)", pos: "n.", phonetic: "/mountain ticket/", example: "Enjoy the wonderful mountain ticket during your trip." },
  "mountain tour": { meaning: "mountain tour (일상·여행 표현)", pos: "n.", phonetic: "/mountain tour/", example: "Enjoy the wonderful mountain tour during your trip." },
  "mountain trail": { meaning: "산길, 등산로", pos: "n.", phonetic: "/mountain trail/", example: "Enjoy the wonderful mountain trail during your trip." },
  "mountain view": { meaning: "mountain view (일상·여행 표현)", pos: "n.", phonetic: "/mountain view/", example: "Enjoy the wonderful mountain view during your trip." },
  "mountain walk": { meaning: "mountain walk (일상·여행 표현)", pos: "n.", phonetic: "/mountain walk/", example: "Enjoy the wonderful mountain walk during your trip." },
  "mouse": { meaning: "생쥐, 컴퓨터 마우스", pos: "n.", phonetic: "/maʊs/", example: "Click with your computer mouse." },
  "mouth": { meaning: "입, 입구", pos: "n.", phonetic: "/maʊθ/", example: "Open your mouth and pronounce clearly." },
  "move": { meaning: "움직이다, 이사하다; 움직임", pos: "v./n.", phonetic: "/muːv/", example: "Move your body to the rhythm." },
  "movie": { meaning: "영화", pos: "n.", phonetic: "/ˈmuːvi/", example: "Watch an educational English animation movie." },
  "mozzarella": { meaning: "모차렐라 치즈", pos: "n.", phonetic: "/ˌmɑːtsəˈrelə/", example: "Slice fresh creamy buffalo mozzarella with tomatoes." },
  "muffin": { meaning: "머핀", pos: "n.", phonetic: "/ˈmʌfɪn/", example: "Grab a warm blueberry muffin and coffee for breakfast." },
  "multiple": { meaning: "다양한, 다수의; 배수", pos: "a./n.", phonetic: "/ˈmʌltɪpl/", example: "Multiple choice exam questions." },
  "multiply": { meaning: "곱하다, 크게 증가시키다", pos: "v.", phonetic: "/ˈmʌltɪplaɪ/", example: "Multiply three by four." },
  "multitude": { meaning: "다수, 군중", pos: "n.", phonetic: "/ˈmʌltɪtuːd/", example: "A multitude of learning resources." },
  "muscle": { meaning: "근육, 힘", pos: "n.", phonetic: "/ˈmʌsl/", example: "Regular workouts build strong muscles." },
  "museum": { meaning: "박물관, 미술관", pos: "n.", phonetic: "/mjuˈziːəm/", example: "Visit the national science museum." },
  "museum pass": { meaning: "박물관 패스", pos: "n.", phonetic: "/mjuˈziːəm pæs/", example: "Skip long ticket lines using a Paris museum pass." },
  "music": { meaning: "음악, 곡조", pos: "n.", phonetic: "/ˈmjuːzɪk/", example: "Listen to relaxing classical music." },
  "musician": { meaning: "음악가, 연주자", pos: "n.", phonetic: "/mjuˈzɪʃn/", example: "The talented musician plays piano." },
  "mustard": { meaning: "겨자, 머스터드", pos: "n.", phonetic: "/ˈmʌstərd/", example: "Squeeze spicy Dijon mustard onto your hot dog." },
  "mutual": { meaning: "상호간의, 공동의", pos: "a.", phonetic: "/ˈmjuːtʃuəl/", example: "Cultivate mutual trust and respect." },
  "mystery": { meaning: "신비, 불가사의, 수수께끼", pos: "n.", phonetic: "/ˈmɪstəri/", example: "Solve the scientific mystery." },
  "myth": { meaning: "신화, 잘못된 통념", pos: "n.", phonetic: "/mɪθ/", example: "Dispel common nutritional myths." },
  "nachos": { meaning: "나초", pos: "n.", phonetic: "/ˈnɑːtʃoʊz/", example: "Melt cheddar cheese over crispy tortilla nachos with jalapenos." },
  "nail clipper": { meaning: "손톱깎이", pos: "n.", phonetic: "/ˈneɪl ˈklɪpər/", example: "Pack stainless steel nail clippers in your toiletry kit." },
  "nail polish": { meaning: "매니큐어, 네일 폴리쉬", pos: "n.", phonetic: "/ˈneɪl ˈpɑːlɪʃ/", example: "Paint nails with shiny coral pink nail polish." },
  "naive": { meaning: "순진한, 순진무구한", pos: "a.", phonetic: "/naɪˈiːv/", example: "Don't hold naive expectations." },
  "name": { meaning: "이름, 명성; 명명하다", pos: "n./v.", phonetic: "/neɪm/", example: "Enter your full name." },
  "napkin": { meaning: "냅킨, 휴지", pos: "n.", phonetic: "/ˈnæpkɪn/", example: "Wipe your hands gently with a soft cloth napkin." },
  "narrative": { meaning: "이야기, 서술; 서술적인", pos: "n./a.", phonetic: "/ˈnærətɪv/", example: "Write a compelling narrative essay." },
  "narrow": { meaning: "좁은, 편협한; 좁히다", pos: "a./v.", phonetic: "/ˈnæroʊ/", example: "Narrow down your research topic." },
  "nation": { meaning: "국가, 국민, 민족", pos: "n.", phonetic: "/ˈneɪʃn/", example: "A prosperous democratic nation." },
  "native": { meaning: "토착의, 원산의; 원주민", pos: "a./n.", phonetic: "/ˈneɪtɪv/", example: "Listen to native English pronunciations." },
  "nature": { meaning: "자연, 본성, 성질", pos: "n.", phonetic: "/ˈneɪtʃər/", example: "Respect the delicate balance of nature." },
  "navigate": { meaning: "항해하다, 길을 찾다", pos: "v.", phonetic: "/ˈnævɪɡeɪt/", example: "Navigate through the app smoothly." },
  "navigation app": { meaning: "길찾기 앱, 내비게이션 앱", pos: "n.", phonetic: "/ˌnævɪˈɡeɪʃn æp/", example: "Check walking directions using a smartphone navigation app." },
  "near": { meaning: "가까운; 가까이; ~근처에", pos: "a./ad./prep.", phonetic: "/nɪr/", example: "My home is near the school." },
  "necessary": { meaning: "필요한, 필연적인", pos: "a.", phonetic: "/ˈnesəseri/", example: "Sleep is necessary for memory consolidation." },
  "necessity": { meaning: "필요성, 필수품", pos: "n.", phonetic: "/nəˈsesəti/", example: "Water is a primary life necessity." },
  "neck": { meaning: "목, 목덜미", pos: "n.", phonetic: "/nek/", example: "Wear a warm scarf around your neck." },
  "neck pillow": { meaning: "목베개, 목쿠션", pos: "n.", phonetic: "/ˈnek ˈpɪloʊ/", example: "Rest your head on a memory foam neck pillow during long flights." },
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
  "night market": { meaning: "야시장", pos: "n.", phonetic: "/ˈnaɪt ˈmɑːrkɪt/", example: "Taste delicious street skewers at the bustling night market." },
  "night tour": { meaning: "야경 투어", pos: "n.", phonetic: "/ˈnaɪt tʊr/", example: "Book an open-top bus night tour of illuminated bridges." },
  "nightstand": { meaning: "침대 협탁", pos: "n.", phonetic: "/ˈnaɪtstænd/", example: "Place your glasses and water glass on the nightstand." },
  "noble": { meaning: "고결한, 숭고한, 귀족의", pos: "a.", phonetic: "/ˈnoʊbl/", example: "Education is a noble pursuit." },
  "nomad": { meaning: "유목민, 방랑자", pos: "n.", phonetic: "/ˈnoʊmæd/", example: "Traditional desert nomads." },
  "noodle soup": { meaning: "국수, 국물 면요리", pos: "n.", phonetic: "/ˈnuːdl suːp/", example: "Slurp warm savory beef noodle soup on a cold evening." },
  "noon": { meaning: "정오, 낮 12시", pos: "n.", phonetic: "/nuːn/", example: "Eat lunch at twelve noon." },
  "norm": { meaning: "규범, 표준, 기준", pos: "n.", phonetic: "/nɔːrm/", example: "Social norms guide polite behavior." },
  "north": { meaning: "북쪽, 북부; 북쪽의", pos: "n./a.", phonetic: "/nɔːrθ/", example: "Migrating birds fly north in spring." },
  "nose": { meaning: "코, 후각", pos: "n.", phonetic: "/noʊz/", example: "Breathe fresh air through your nose." },
  "no-show": { meaning: "예약 부도, 노쇼", pos: "n.", phonetic: "/ˈnoʊ ʃoʊ/", example: "Hotels charge a cancellation fee for guest no-shows." },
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
  "nut allergy": { meaning: "견과류 알레르기", pos: "n.", phonetic: "/ˈnʌt ˈælərdʒi/", example: "Inform the waiter if you suffer from a severe nut allergy." },
  "nutella": { meaning: "누텔라 (헤이즐넛 초코 스프레드)", pos: "n.", phonetic: "/nuːˈtelə/", example: "Spread rich Nutella over warm breakfast waffles." },
  "nutrition": { meaning: "영양, 영양 섭취", pos: "n.", phonetic: "/nuˈtrɪʃn/", example: "Good nutrition fuels brain growth." },
  "oasis": { meaning: "오아시스, 안식처", pos: "n.", phonetic: "/oʊˈeɪsɪs/", example: "A green oasis in the desert." },
  "oat milk": { meaning: "오트 밀크, 귀리 우유", pos: "n.", phonetic: "/ˈoʊt mɪlk/", example: "Can I substitute dairy milk with oat milk in my latte?" },
  "oatmeal": { meaning: "오트밀, 귀리죽", pos: "n.", phonetic: "/ˈoʊtmiːl/", example: "Cook warm oatmeal topped with cinnamon and sliced banana." },
  "obedient": { meaning: "순종적인, 복종하는", pos: "a.", phonetic: "/əˈbiːdiənt/", example: "An obedient and well-trained puppy." },
  "obesity": { meaning: "비만, 과체중", pos: "n.", phonetic: "/oʊˈbiːsəti/", example: "Childhood obesity is a health concern." },
  "object": { meaning: "물체, 대상, 목적어; 반대하다", pos: "n./v.", phonetic: "/ˈɑːbdʒekt/", example: "Identify direct objects in sentences." },
  "objective": { meaning: "목표, 목적; 객관적인", pos: "n./a.", phonetic: "/əbˈdʒektɪv/", example: "Reach the 3,000 words study objective." },
  "obligate": { meaning: "의무를 지우다", pos: "v.", phonetic: "/ˈɑːblɪɡeɪt/", example: "Honor your promises diligently." },
  "obligation": { meaning: "의무, 책임", pos: "n.", phonetic: "/ˌɑːblɪˈɡeɪʃn/", example: "Fulfill your civic obligations." },
  "obscure": { meaning: "모호한, 잘 알려지지 않은", pos: "a.", phonetic: "/əbˈskjʊr/", example: "Clarify obscure vocabulary origins." },
  "observation deck": { meaning: "전망대", pos: "n.", phonetic: "/ˌɑːbzərˈveɪʃn dek/", example: "Enjoy a 360-degree panorama from the skyscraper observation deck." },
  "observe": { meaning: "관찰하다, 준수하다", pos: "v.", phonetic: "/əbˈzɜːrv/", example: "Observe the experiment results closely." },
  "obstacle": { meaning: "장애물, 걸림돌", pos: "n.", phonetic: "/ˈɑːbstəkl/", example: "Overcome all obstacles on your path." },
  "obtain": { meaning: "얻다, 획득하다", pos: "v.", phonetic: "/əbˈteɪn/", example: "Obtain a high score through hard work." },
  "obvious": { meaning: "명백한, 분명한", pos: "a.", phonetic: "/ˈɑːbviəs/", example: "The correct quiz answer was obvious." },
  "occasion": { meaning: "때, 경우, 특별한 행사", pos: "n.", phonetic: "/əˈkeɪʒn/", example: "Celebrate on special occasions." },
  "occupy": { meaning: "차지하다, 점령하다", pos: "v.", phonetic: "/ˈɑːkjupaɪ/", example: "Study occupies three hours daily." },
  "occur": { meaning: "일어나다, 발생하다, 떠오르다", pos: "v.", phonetic: "/əˈkɜːr/", example: "A good idea occurred to me." },
  "occurrence": { meaning: "발생, 일어난 일", pos: "n.", phonetic: "/əˈkɜːrəns/", example: "A rare astronomical occurrence." },
  "ocean": { meaning: "대양, 바다", pos: "n.", phonetic: "/ˈoʊʃn/", example: "The vast blue Pacific Ocean." },
  "ocean basket": { meaning: "ocean basket (일상·여행 표현)", pos: "n.", phonetic: "/ocean basket/", example: "Enjoy the wonderful ocean basket during your trip." },
  "ocean booth": { meaning: "ocean booth (일상·여행 표현)", pos: "n.", phonetic: "/ocean booth/", example: "Enjoy the wonderful ocean booth during your trip." },
  "ocean breeze": { meaning: "바닷바람, 해풍", pos: "n.", phonetic: "/ocean breeze/", example: "Enjoy the wonderful ocean breeze during your trip." },
  "ocean buffet": { meaning: "ocean buffet (일상·여행 표현)", pos: "n.", phonetic: "/ocean buffet/", example: "Enjoy the wonderful ocean buffet during your trip." },
  "ocean cafe": { meaning: "ocean cafe (일상·여행 표현)", pos: "n.", phonetic: "/ocean cafe/", example: "Enjoy the wonderful ocean cafe during your trip." },
  "ocean card": { meaning: "ocean card (일상·여행 표현)", pos: "n.", phonetic: "/ocean card/", example: "Enjoy the wonderful ocean card during your trip." },
  "ocean corner": { meaning: "ocean corner (일상·여행 표현)", pos: "n.", phonetic: "/ocean corner/", example: "Enjoy the wonderful ocean corner during your trip." },
  "ocean counter": { meaning: "ocean counter (일상·여행 표현)", pos: "n.", phonetic: "/ocean counter/", example: "Enjoy the wonderful ocean counter during your trip." },
  "ocean deck": { meaning: "ocean deck (일상·여행 표현)", pos: "n.", phonetic: "/ocean deck/", example: "Enjoy the wonderful ocean deck during your trip." },
  "ocean express": { meaning: "ocean express (일상·여행 표현)", pos: "n.", phonetic: "/ocean express/", example: "Enjoy the wonderful ocean express during your trip." },
  "ocean fare": { meaning: "ocean fare (일상·여행 표현)", pos: "n.", phonetic: "/ocean fare/", example: "Enjoy the wonderful ocean fare during your trip." },
  "ocean guide": { meaning: "ocean guide (일상·여행 표현)", pos: "n.", phonetic: "/ocean guide/", example: "Enjoy the wonderful ocean guide during your trip." },
  "ocean kiosk": { meaning: "ocean kiosk (일상·여행 표현)", pos: "n.", phonetic: "/ocean kiosk/", example: "Enjoy the wonderful ocean kiosk during your trip." },
  "ocean line": { meaning: "ocean line (일상·여행 표현)", pos: "n.", phonetic: "/ocean line/", example: "Enjoy the wonderful ocean line during your trip." },
  "ocean lounge": { meaning: "ocean lounge (일상·여행 표현)", pos: "n.", phonetic: "/ocean lounge/", example: "Enjoy the wonderful ocean lounge during your trip." },
  "ocean market": { meaning: "ocean market (일상·여행 표현)", pos: "n.", phonetic: "/ocean market/", example: "Enjoy the wonderful ocean market during your trip." },
  "ocean pass": { meaning: "ocean pass (일상·여행 표현)", pos: "n.", phonetic: "/ocean pass/", example: "Enjoy the wonderful ocean pass during your trip." },
  "ocean platter": { meaning: "ocean platter (일상·여행 표현)", pos: "n.", phonetic: "/ocean platter/", example: "Enjoy the wonderful ocean platter during your trip." },
  "ocean room": { meaning: "ocean room (일상·여행 표현)", pos: "n.", phonetic: "/ocean room/", example: "Enjoy the wonderful ocean room during your trip." },
  "ocean shuttle": { meaning: "ocean shuttle (일상·여행 표현)", pos: "n.", phonetic: "/ocean shuttle/", example: "Enjoy the wonderful ocean shuttle during your trip." },
  "ocean special": { meaning: "ocean special (일상·여행 표현)", pos: "n.", phonetic: "/ocean special/", example: "Enjoy the wonderful ocean special during your trip." },
  "ocean spot": { meaning: "ocean spot (일상·여행 표현)", pos: "n.", phonetic: "/ocean spot/", example: "Enjoy the wonderful ocean spot during your trip." },
  "ocean station": { meaning: "ocean station (일상·여행 표현)", pos: "n.", phonetic: "/ocean station/", example: "Enjoy the wonderful ocean station during your trip." },
  "ocean suite": { meaning: "ocean suite (일상·여행 표현)", pos: "n.", phonetic: "/ocean suite/", example: "Enjoy the wonderful ocean suite during your trip." },
  "ocean table": { meaning: "ocean table (일상·여행 표현)", pos: "n.", phonetic: "/ocean table/", example: "Enjoy the wonderful ocean table during your trip." },
  "ocean ticket": { meaning: "ocean ticket (일상·여행 표현)", pos: "n.", phonetic: "/ocean ticket/", example: "Enjoy the wonderful ocean ticket during your trip." },
  "ocean tour": { meaning: "ocean tour (일상·여행 표현)", pos: "n.", phonetic: "/ocean tour/", example: "Enjoy the wonderful ocean tour during your trip." },
  "ocean trail": { meaning: "ocean trail (일상·여행 표현)", pos: "n.", phonetic: "/ocean trail/", example: "Enjoy the wonderful ocean trail during your trip." },
  "ocean view": { meaning: "오션 뷰, 바다 전망", pos: "n.", phonetic: "/ˈoʊʃn vjuː/", example: "Book a luxury deluxe room with an unobstructed ocean view." },
  "ocean walk": { meaning: "ocean walk (일상·여행 표현)", pos: "n.", phonetic: "/ocean walk/", example: "Enjoy the wonderful ocean walk during your trip." },
  "offense": { meaning: "위반, 범죄, 공격, 모욕", pos: "n.", phonetic: "/əˈfens/", example: "Plagiarism is a serious offense." },
  "offensive": { meaning: "모욕적인, 공격적인", pos: "a.", phonetic: "/əˈfensɪv/", example: "Never use offensive words." },
  "office": { meaning: "사무실, 직무실", pos: "n.", phonetic: "/ˈɔːfɪs/", example: "Teachers gather in the faculty office." },
  "official": { meaning: "공식적인; 공무원", pos: "a./n.", phonetic: "/əˈfɪʃl/", example: "The official school announcement." },
  "offline map": { meaning: "오프라인 지도", pos: "n.", phonetic: "/ˌɔːfˈlaɪn mæp/", example: "Download offline maps in advance in case mobile data is lost." },
  "offspring": { meaning: "자식, 새끼, 성과", pos: "n.", phonetic: "/ˈɔːfsprɪŋ/", example: "Animals protect their offspring." },
  "often": { meaning: "자주, 종종", pos: "ad.", phonetic: "/ˈɔːfn/", example: "Review vocabulary flashcards often." },
  "oil": { meaning: "기름, 오일, 석유", pos: "n.", phonetic: "/ɔɪl/", example: "Pour olive oil on the fresh salad." },
  "old": { meaning: "늙은, 나이 든, 오래된", pos: "a.", phonetic: "/oʊld/", example: "Respect elderly wise people." },
  "olive oil": { meaning: "올리브유", pos: "n.", phonetic: "/ˈɑːlɪv ɔɪl/", example: "Drizzle extra virgin olive oil over the fresh burrata salad." },
  "omelet": { meaning: "오믈렛", pos: "n.", phonetic: "/ˈɑːmlət/", example: "Order a fluffy cheese and mushroom omelet for breakfast." },
  "omit": { meaning: "생략하다, 빼다", pos: "v.", phonetic: "/əˈmɪt/", example: "Do not omit any test questions." },
  "one-way ticket": { meaning: "편도 승차권", pos: "n.", phonetic: "/ˌwʌn ˈweɪ ˈtɪkɪt/", example: "Buy a one-way ticket on the express bullet train." },
  "ongoing": { meaning: "진행 중인, 지속되는", pos: "a.", phonetic: "/ˈɑːnɡoʊɪŋ/", example: "Ongoing vocabulary practice." },
  "onion": { meaning: "양파", pos: "n.", phonetic: "/ˈʌnjən/", example: "Chop sweet onions for the stew." },
  "online booking": { meaning: "온라인 예약", pos: "n.", phonetic: "/ˌɑːnˈlaɪn ˈbʊkɪŋ/", example: "Receive a 15% discount for early online booking." },
  "online check-in": { meaning: "온라인 탑승수속, 모바일 체크인", pos: "n.", phonetic: "/ˌɑːnˈlaɪn ˈtʃek ɪn/", example: "Complete online check-in 24 hours before your flight departure." },
  "open": { meaning: "열다; 열려 있는", pos: "v./a.", phonetic: "/ˈoʊpən/", example: "Open the book to page ten." },
  "open-air bath": { meaning: "노천탕, 야외 온천", pos: "n.", phonetic: "/ˌoʊpən ˈer bæθ/", example: "Soak in a scenic mountain open-air bath under falling snow." },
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
  "organic tea": { meaning: "유기농 차", pos: "n.", phonetic: "/ɔːrˈɡænɪk tiː/", example: "Sip soothing certified organic chamomile tea." },
  "organize": { meaning: "조직하다, 정리하다", pos: "v.", phonetic: "/ˈɔːrɡənaɪz/", example: "Organize vocabulary into neat folders." },
  "orient": { meaning: "지향하게 하다, 적응시키다; 동양", pos: "v./n.", phonetic: "/ˈɔːrient/", example: "Orient lessons toward practical communication." },
  "oriental": { meaning: "동양의, 동양적인", pos: "a.", phonetic: "/ˌɔːriˈentl/", example: "Admire traditional oriental art." },
  "origin": { meaning: "기원, 유래, 출신", pos: "n.", phonetic: "/ˈɔːrɪdʒɪn/", example: "Study the historical origin of words." },
  "original": { meaning: "독창적인, 원래의; 원작", pos: "a./n.", phonetic: "/əˈrɪdʒənl/", example: "Write an original essay." },
  "ornament": { meaning: "장식품; 장식하다", pos: "n./v.", phonetic: "/ˈɔːrnəmənt/", example: "Hang sparkling holiday ornaments." },
  "outcome": { meaning: "결과, 성과", pos: "n.", phonetic: "/ˈaʊtkʌm/", example: "A magnificent quiz outcome." },
  "outdoor seating": { meaning: "야외 좌석, 테라스 석", pos: "n.", phonetic: "/ˌaʊtˈdɔːr ˈsiːtɪŋ/", example: "Let us request outdoor seating to enjoy the sunny breeze." },
  "outlet mall": { meaning: "아웃렛 몰, 상설할인매장", pos: "n.", phonetic: "/ˈaʊtlet mɔːl/", example: "Shop designer brands at bargain prices in the outlet mall." },
  "outline": { meaning: "개요, 윤곽; 요약하다", pos: "n./v.", phonetic: "/ˈaʊtlaɪn/", example: "Write an outline before drafting." },
  "outlook": { meaning: "전망, 견해, 경치", pos: "n.", phonetic: "/ˈaʊtlʊk/", example: "A bright future academic outlook." },
  "output": { meaning: "출력, 생산량; 출력하다", pos: "n./v.", phonetic: "/ˈaʊtpʊt/", example: "Active speaking is language output." },
  "outright": { meaning: "완전한, 노골적인; 완전히", pos: "a./ad.", phonetic: "/ˈaʊtraɪt/", example: "Win an outright victory." },
  "outspoken": { meaning: "솔직한, 거침없이 말하는", pos: "a.", phonetic: "/aʊtˈspoʊkən/", example: "An outspoken advocate for education." },
  "outward": { meaning: "겉보기의, 밖으로 향하는", pos: "a./ad.", phonetic: "/ˈaʊtwərd/", example: "Focus on inner growth, not outward look." },
  "outweigh": { meaning: "~보다 더 중요하다", pos: "v.", phonetic: "/ˌaʊtˈweɪ/", example: "Benefits far outweigh the costs." },
  "overall": { meaning: "전반적인, 전체의; 전반적으로", pos: "a./ad.", phonetic: "/ˌoʊvərˈɔːl/", example: "Overall reading comprehension improved." },
  "overcoat": { meaning: "외투, 오버코트", pos: "n.", phonetic: "/ˈoʊvərkoʊt/", example: "Wear a heavy wool overcoat during chilly European winters." },
  "overcome": { meaning: "극복하다, 이겨내다", pos: "v.", phonetic: "/ˌoʊvərˈkʌm/", example: "Overcome fear through practice." },
  "overhead compartment": { meaning: "기내 수하물 보관함", pos: "n.", phonetic: "/ˈoʊvərhed kəmˈpɑːrtmənt/", example: "Stow your rolling carry-on luggage inside the overhead compartment." },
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
  "packed lunch": { meaning: "포장 도시락", pos: "n.", phonetic: "/ˌpækt ˈlʌntʃ/", example: "Take a packed lunch with sandwiches on your mountain trek." },
  "pad thai": { meaning: "팟타이 (태국 볶음 쌀국수)", pos: "n.", phonetic: "/ˌpæd ˈtaɪ/", example: "Squeeze fresh lime over steaming shrimp pad thai noodles." },
  "pain": { meaning: "고통, 아픔, 수고", pos: "n.", phonetic: "/peɪn/", example: "No pain, no gain." },
  "paint": { meaning: "페인트칠하다, 그림을 그리다; 물감", pos: "v./n.", phonetic: "/peɪnt/", example: "Paint a picture with watercolors." },
  "painter": { meaning: "화가, 페인트공", pos: "n.", phonetic: "/ˈpeɪntər/", example: "The painter created a masterwork." },
  "pajamas": { meaning: "잠옷, 파자마", pos: "n.", phonetic: "/pəˈdʒɑːməz/", example: "Change into cozy silk pajamas after a hot bath." },
  "palace": { meaning: "궁전, 왕궁", pos: "n.", phonetic: "/ˈpæləs/", example: "Visit Gyeongbokgung Palace in Seoul." },
  "palace basket": { meaning: "palace basket (일상·여행 표현)", pos: "n.", phonetic: "/palace basket/", example: "Enjoy the wonderful palace basket during your trip." },
  "palace booth": { meaning: "palace booth (일상·여행 표현)", pos: "n.", phonetic: "/palace booth/", example: "Enjoy the wonderful palace booth during your trip." },
  "palace breeze": { meaning: "palace breeze (일상·여행 표현)", pos: "n.", phonetic: "/palace breeze/", example: "Enjoy the wonderful palace breeze during your trip." },
  "palace buffet": { meaning: "palace buffet (일상·여행 표현)", pos: "n.", phonetic: "/palace buffet/", example: "Enjoy the wonderful palace buffet during your trip." },
  "palace cafe": { meaning: "palace cafe (일상·여행 표현)", pos: "n.", phonetic: "/palace cafe/", example: "Enjoy the wonderful palace cafe during your trip." },
  "palace card": { meaning: "palace card (일상·여행 표현)", pos: "n.", phonetic: "/palace card/", example: "Enjoy the wonderful palace card during your trip." },
  "palace corner": { meaning: "palace corner (일상·여행 표현)", pos: "n.", phonetic: "/palace corner/", example: "Enjoy the wonderful palace corner during your trip." },
  "palace counter": { meaning: "palace counter (일상·여행 표현)", pos: "n.", phonetic: "/palace counter/", example: "Enjoy the wonderful palace counter during your trip." },
  "palace deck": { meaning: "palace deck (일상·여행 표현)", pos: "n.", phonetic: "/palace deck/", example: "Enjoy the wonderful palace deck during your trip." },
  "palace express": { meaning: "palace express (일상·여행 표현)", pos: "n.", phonetic: "/palace express/", example: "Enjoy the wonderful palace express during your trip." },
  "palace fare": { meaning: "palace fare (일상·여행 표현)", pos: "n.", phonetic: "/palace fare/", example: "Enjoy the wonderful palace fare during your trip." },
  "palace guide": { meaning: "palace guide (일상·여행 표현)", pos: "n.", phonetic: "/palace guide/", example: "Enjoy the wonderful palace guide during your trip." },
  "palace kiosk": { meaning: "palace kiosk (일상·여행 표현)", pos: "n.", phonetic: "/palace kiosk/", example: "Enjoy the wonderful palace kiosk during your trip." },
  "palace line": { meaning: "palace line (일상·여행 표현)", pos: "n.", phonetic: "/palace line/", example: "Enjoy the wonderful palace line during your trip." },
  "palace lounge": { meaning: "palace lounge (일상·여행 표현)", pos: "n.", phonetic: "/palace lounge/", example: "Enjoy the wonderful palace lounge during your trip." },
  "palace market": { meaning: "palace market (일상·여행 표현)", pos: "n.", phonetic: "/palace market/", example: "Enjoy the wonderful palace market during your trip." },
  "palace pass": { meaning: "palace pass (일상·여행 표현)", pos: "n.", phonetic: "/palace pass/", example: "Enjoy the wonderful palace pass during your trip." },
  "palace platter": { meaning: "palace platter (일상·여행 표현)", pos: "n.", phonetic: "/palace platter/", example: "Enjoy the wonderful palace platter during your trip." },
  "palace room": { meaning: "palace room (일상·여행 표현)", pos: "n.", phonetic: "/palace room/", example: "Enjoy the wonderful palace room during your trip." },
  "palace shuttle": { meaning: "palace shuttle (일상·여행 표현)", pos: "n.", phonetic: "/palace shuttle/", example: "Enjoy the wonderful palace shuttle during your trip." },
  "palace special": { meaning: "palace special (일상·여행 표현)", pos: "n.", phonetic: "/palace special/", example: "Enjoy the wonderful palace special during your trip." },
  "palace spot": { meaning: "palace spot (일상·여행 표현)", pos: "n.", phonetic: "/palace spot/", example: "Enjoy the wonderful palace spot during your trip." },
  "palace station": { meaning: "palace station (일상·여행 표현)", pos: "n.", phonetic: "/palace station/", example: "Enjoy the wonderful palace station during your trip." },
  "palace suite": { meaning: "palace suite (일상·여행 표현)", pos: "n.", phonetic: "/palace suite/", example: "Enjoy the wonderful palace suite during your trip." },
  "palace table": { meaning: "palace table (일상·여행 표현)", pos: "n.", phonetic: "/palace table/", example: "Enjoy the wonderful palace table during your trip." },
  "palace ticket": { meaning: "palace ticket (일상·여행 표현)", pos: "n.", phonetic: "/palace ticket/", example: "Enjoy the wonderful palace ticket during your trip." },
  "palace tour": { meaning: "palace tour (일상·여행 표현)", pos: "n.", phonetic: "/palace tour/", example: "Enjoy the wonderful palace tour during your trip." },
  "palace trail": { meaning: "palace trail (일상·여행 표현)", pos: "n.", phonetic: "/palace trail/", example: "Enjoy the wonderful palace trail during your trip." },
  "palace view": { meaning: "palace view (일상·여행 표현)", pos: "n.", phonetic: "/palace view/", example: "Enjoy the wonderful palace view during your trip." },
  "palace walk": { meaning: "palace walk (일상·여행 표현)", pos: "n.", phonetic: "/palace walk/", example: "Enjoy the wonderful palace walk during your trip." },
  "pancake syrup": { meaning: "팬케이크 시럽", pos: "n.", phonetic: "/ˈpænkeɪk ˈsɪrəp/", example: "Pour generous golden pancake syrup over buttered flapjacks." },
  "panel": { meaning: "패널, 토론자단, 판자", pos: "n.", phonetic: "/ˈpænl/", example: "A panel of expert educators." },
  "panic": { meaning: "공황, 극심한 공포; 당황하다", pos: "n./v.", phonetic: "/ˈpænɪk/", example: "Don't panic during challenging exams." },
  "panini": { meaning: "파니니 (이탈리아식 구운 샌드위치)", pos: "n.", phonetic: "/pəˈniːni/", example: "Press a crispy prosciutto and mozzarella panini for lunch." },
  "panna cotta": { meaning: "판나코타 (이탈리아식 푸딩)", pos: "n.", phonetic: "/ˌpænə ˈkɑːtə/", example: "Finish dinner with creamy raspberry panna cotta dessert." },
  "pants": { meaning: "바지", pos: "n.", phonetic: "/pænts/", example: "Wear comfortable blue pants." },
  "pantyhose": { meaning: "팬티스타킹", pos: "n.", phonetic: "/ˈpæntihoʊz/", example: "Wear sheer black pantyhose with your formal evening skirt." },
  "paper": { meaning: "종이, 서류, 신문", pos: "n.", phonetic: "/ˈpeɪpər/", example: "Write notes on clean white paper." },
  "paprika": { meaning: "파프리카, 파프리카 가루", pos: "n.", phonetic: "/pəˈpriːkə/", example: "Dust roasted chicken with smoky Spanish paprika powder." },
  "paradise": { meaning: "낙원, 천국", pos: "n.", phonetic: "/ˈpærədaɪs/", example: "A peaceful nature paradise." },
  "paradox": { meaning: "역설, 패러독스", pos: "n.", phonetic: "/ˈpærədɑːks/", example: "Explore the paradox of time." },
  "paragliding": { meaning: "패러글라이딩", pos: "n.", phonetic: "/ˈpærəɡlaɪdɪŋ/", example: "Glide gracefully over alpine lakes while tandem paragliding." },
  "paragraph": { meaning: "문단, 단락, 절", pos: "n.", phonetic: "/ˈpærəɡræf/", example: "Summarize each paragraph in one sentence." },
  "parallel": { meaning: "평행의, 유사한; 유사점", pos: "a./n.", phonetic: "/ˈpærəlel/", example: "Draw two parallel lines." },
  "parameter": { meaning: "매개변수, 기준 한도", pos: "n.", phonetic: "/pəˈræmɪtər/", example: "Set test scoring parameters." },
  "paramount": { meaning: "가장 중요한, 최고의", pos: "a.", phonetic: "/ˈpærəmaʊnt/", example: "Daily practice is of paramount importance." },
  "paraphrase": { meaning: "바꿔 쓰다; 다른 말로 바꿈", pos: "v./n.", phonetic: "/ˈpærəfreɪz/", example: "Paraphrase the main idea in your words." },
  "parent": { meaning: "부모, 어버이", pos: "n.", phonetic: "/ˈperənt/", example: "Love and respect your parents." },
  "park": { meaning: "공원; 주차하다", pos: "n./v.", phonetic: "/pɑːrk/", example: "Take a walk in the green park." },
  "parmesan": { meaning: "파마산 치즈", pos: "n.", phonetic: "/ˈpɑːrməzɑːn/", example: "Grate fresh savory parmesan cheese generously over pasta." },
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
  "passport holder": { meaning: "여권 지갑, 여권 케이스", pos: "n.", phonetic: "/ˈpæspɔːrt ˈhoʊldər/", example: "Protect your passport and boarding slips inside a leather holder." },
  "passport photo": { meaning: "여권 사진", pos: "n.", phonetic: "/ˈpæspɔːrt ˈfoʊtoʊ/", example: "Take updated white-background passport photos for visa renewal." },
  "pasta salad": { meaning: "파스타 샐러드", pos: "n.", phonetic: "/ˈpɑːstə ˈsæləd/", example: "Toss chilled fusilli pasta salad with olives and feta." },
  "pastrami": { meaning: "파스트라미 (훈제 쇠고기 햄)", pos: "n.", phonetic: "/pəˈstrɑːmi/", example: "Stack hot spicy pastrami high on fresh rye bread." },
  "pastry chef": { meaning: "제과사, 파티시에", pos: "n.", phonetic: "/ˈpeɪstri ʃef/", example: "The pastry chef baked exquisite strawberry fruit tarts." },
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
  "peach tea": { meaning: "복숭아 홍차, 피치 티", pos: "n.", phonetic: "/ˈpiːtʃ tiː/", example: "Drink iced sweet peach tea garnished with fresh mint." },
  "peak": { meaning: "정점, 최고조, 산봉우리", pos: "n.", phonetic: "/piːk/", example: "Reach the peak of academic performance." },
  "peanut butter": { meaning: "땅콩버터", pos: "n.", phonetic: "/ˌpiːnʌt ˈbʌtər/", example: "Spread creamy peanut butter and fruit jelly on toast." },
  "peculiar": { meaning: "특이한, 독특한", pos: "a.", phonetic: "/pɪˈkjuːliər/", example: "A peculiar and fascinating nuance." },
  "pedal": { meaning: "페달; 페달을 밟다", pos: "n./v.", phonetic: "/ˈpedl/", example: "Push bicycle pedals smoothly." },
  "pedestrian street": { meaning: "보행자 전용 도로", pos: "n.", phonetic: "/pəˈdestriən striːt/", example: "Stroll along the historic car-free pedestrian street." },
  "pedicure": { meaning: "페디큐어, 발톱 손질", pos: "n.", phonetic: "/ˈpedɪkjʊr/", example: "Relax with a soothing lavender foot bath and pedicure." },
  "peer": { meaning: "동료, 또래; 자세히 보다", pos: "n./v.", phonetic: "/pɪr/", example: "Help peers learn new vocabulary." },
  "pen": { meaning: "펜, 만년필", pos: "n.", phonetic: "/pen/", example: "Write with a smooth blue ink pen." },
  "penalty": { meaning: "벌칙, 처벌, 페널티", pos: "n.", phonetic: "/ˈpenəlti/", example: "A soccer penalty kick." },
  "pencil": { meaning: "연필", pos: "n.", phonetic: "/ˈpensl/", example: "Sharpen your pencil before class." },
  "pendulum": { meaning: "진자, 흔들리는 추", pos: "n.", phonetic: "/ˈpendʒələm/", example: "The clock pendulum swings evenly." },
  "penetrate": { meaning: "관통하다, 꿰뚫어 보다", pos: "v.", phonetic: "/ˈpenətreɪt/", example: "Sunlight penetrates deep clear water." },
  "pension": { meaning: "연금, 퇴직금", pos: "n.", phonetic: "/ˈpenʃn/", example: "Plan for retirement pension funds." },
  "people": { meaning: "사람들, 국민, 민족", pos: "n.", phonetic: "/ˈpiːpl/", example: "Many people gathered in the hall." },
  "peppermint tea": { meaning: "페퍼민트 차", pos: "n.", phonetic: "/ˈpepərmɪnt tiː/", example: "Drink cooling peppermint tea to aid evening digestion." },
  "perceive": { meaning: "인식하다, 감지하다", pos: "v.", phonetic: "/pərˈsiːv/", example: "Perceive subtle differences in meaning." },
  "percentage": { meaning: "백분율, 비율", pos: "n.", phonetic: "/pərˈsentɪdʒ/", example: "A high percentage of correct answers." },
  "perception": { meaning: "인식, 지각, 통찰", pos: "n.", phonetic: "/pərˈsepʃn/", example: "Sharpen your sensory perception." },
  "perennial": { meaning: "영구한, 다년생의", pos: "a.", phonetic: "/pəˈreniəl/", example: "Perennial garden flowers." },
  "perfect": { meaning: "완벽한; 완벽하게 하다", pos: "a./v.", phonetic: "/ˈpɜːrfɪkt/", example: "Score a perfect 100 on the quiz." },
  "perform": { meaning: "수행하다, 공연하다", pos: "v.", phonetic: "/pərˈfɔːrm/", example: "Perform well in all school subjects." },
  "perfume": { meaning: "향수, 향기", pos: "n.", phonetic: "/ˈpɜːrfjuːm/", example: "A pleasant floral perfume scent." },
  "perfume bottle": { meaning: "향수병", pos: "n.", phonetic: "/ˈpɜːrfjuːm ˈbɑːtl/", example: "Carry a small refillable spray perfume bottle on trips." },
  "period": { meaning: "기간, 시기, 마침표, 교시", pos: "n.", phonetic: "/ˈpɪriəd/", example: "The third period English class." },
  "periodic": { meaning: "주기적인, 정기적인", pos: "a.", phonetic: "/ˌpɪriˈɑːdɪk/", example: "Periodic review stops forgetting." },
  "permanent": { meaning: "영구적인, 영속하는", pos: "a.", phonetic: "/ˈpɜːrmənənt/", example: "Acquire permanent vocabulary knowledge." },
  "permission": { meaning: "허가, 허락, 승인", pos: "n.", phonetic: "/pərˈmɪʃn/", example: "Ask the teacher for permission." },
  "permit": { meaning: "허가하다, 허용하다; 허가증", pos: "v./n.", phonetic: "/pərˈmɪt/", example: "Weather permitting, we will hike." },
  "perpetual": { meaning: "끊임없는, 영구의", pos: "a.", phonetic: "/pərˈpetʃuəl/", example: "Perpetual motion machines are impossible." },
  "persist": { meaning: "지속하다, 고집하다", pos: "v.", phonetic: "/pərˈsɪst/", example: "Persist until you reach mastery." },
  "personal hygiene": { meaning: "개인 위생", pos: "n.", phonetic: "/ˌpɜːrsənl ˈhaɪdʒiːn/", example: "Pack essential personal hygiene items in your dopp kit." },
  "perspective": { meaning: "관점, 시각, 원근법", pos: "n.", phonetic: "/pərˈspektɪv/", example: "Broaden your global perspective." },
  "persuade": { meaning: "설득하다, 납득시키다", pos: "v.", phonetic: "/pərˈsweɪd/", example: "Persuade others with logic and facts." },
  "pessimistic": { meaning: "비관적인, 염세적인", pos: "a.", phonetic: "/ˌpesɪˈmɪstɪk/", example: "Avoid adopting a pessimistic attitude." },
  "pesto": { meaning: "페스토 소스", pos: "n.", phonetic: "/ˈpestoʊ/", example: "Toss spaghetti in fragrant basil, garlic, and pine nut pesto." },
  "pharmacy": { meaning: "약국", pos: "n.", phonetic: "/ˈfɑːrməsi/", example: "Buy pain relievers and throat lozenges at the local pharmacy." },
  "phase": { meaning: "단계, 국면, 양상", pos: "n.", phonetic: "/feɪz/", example: "The initial phase of language learning." },
  "phenomenon": { meaning: "현상, 경이로운 것", pos: "n.", phonetic: "/fəˈnɑːmɪnən/", example: "A remarkable natural phenomenon." },
  "philosopher": { meaning: "철학자", pos: "n.", phonetic: "/fəˈlɑːsəfər/", example: "Socrates was a famous philosopher." },
  "philosophy": { meaning: "철학, 인생관", pos: "n.", phonetic: "/fəˈlɑːsəfi/", example: "Develop a sound life philosophy." },
  "photo album": { meaning: "사진 앨범, 사진첩", pos: "n.", phonetic: "/ˈfoʊtoʊ ˈælbəm/", example: "Print vacation memories into a hardbound photo album." },
  "photo booth": { meaning: "스티커 사진기, 포토 부스", pos: "n.", phonetic: "/ˈfoʊtoʊ buːð/", example: "Snap fun commemorative pictures inside the photo booth." },
  "photo spot": { meaning: "포토존, 사진 명소", pos: "n.", phonetic: "/ˈfoʊtoʊ spɑːt/", example: "Wait in line to take selfies at the cliffside photo spot." },
  "phrase": { meaning: "구, 어구; 말로 표현하다", pos: "n./v.", phonetic: "/freɪz/", example: "Learn essential English phrases." },
  "physical": { meaning: "육체의, 물리적인, 물질의", pos: "a.", phonetic: "/ˈfɪzɪkl/", example: "Physical education keeps you healthy." },
  "physics": { meaning: "물리학", pos: "n.", phonetic: "/ˈfɪzɪks/", example: "Newtonian laws of classical physics." },
  "piano": { meaning: "피아노", pos: "n.", phonetic: "/piˈænoʊ/", example: "Play a Mozart melody on the piano." },
  "pickpocket": { meaning: "소매치기", pos: "n.", phonetic: "/ˈpɪkpɑːkɪt/", example: "Beware of sneaky pickpockets in crowded tourist metro cars." },
  "picnic basket": { meaning: "소풍 바구니, 피크닉 바구니", pos: "n.", phonetic: "/ˈpɪknɪk ˈbæskɪt/", example: "Pack fruit, wine, and cheese into the wicker picnic basket." },
  "picnic booth": { meaning: "picnic booth (일상·여행 표현)", pos: "n.", phonetic: "/picnic booth/", example: "Enjoy the wonderful picnic booth during your trip." },
  "picnic breeze": { meaning: "picnic breeze (일상·여행 표현)", pos: "n.", phonetic: "/picnic breeze/", example: "Enjoy the wonderful picnic breeze during your trip." },
  "picnic buffet": { meaning: "picnic buffet (일상·여행 표현)", pos: "n.", phonetic: "/picnic buffet/", example: "Enjoy the wonderful picnic buffet during your trip." },
  "picnic cafe": { meaning: "picnic cafe (일상·여행 표현)", pos: "n.", phonetic: "/picnic cafe/", example: "Enjoy the wonderful picnic cafe during your trip." },
  "picnic card": { meaning: "picnic card (일상·여행 표현)", pos: "n.", phonetic: "/picnic card/", example: "Enjoy the wonderful picnic card during your trip." },
  "picnic corner": { meaning: "picnic corner (일상·여행 표현)", pos: "n.", phonetic: "/picnic corner/", example: "Enjoy the wonderful picnic corner during your trip." },
  "picnic counter": { meaning: "picnic counter (일상·여행 표현)", pos: "n.", phonetic: "/picnic counter/", example: "Enjoy the wonderful picnic counter during your trip." },
  "picnic deck": { meaning: "picnic deck (일상·여행 표현)", pos: "n.", phonetic: "/picnic deck/", example: "Enjoy the wonderful picnic deck during your trip." },
  "picnic express": { meaning: "picnic express (일상·여행 표현)", pos: "n.", phonetic: "/picnic express/", example: "Enjoy the wonderful picnic express during your trip." },
  "picnic fare": { meaning: "picnic fare (일상·여행 표현)", pos: "n.", phonetic: "/picnic fare/", example: "Enjoy the wonderful picnic fare during your trip." },
  "picnic guide": { meaning: "picnic guide (일상·여행 표현)", pos: "n.", phonetic: "/picnic guide/", example: "Enjoy the wonderful picnic guide during your trip." },
  "picnic kiosk": { meaning: "picnic kiosk (일상·여행 표현)", pos: "n.", phonetic: "/picnic kiosk/", example: "Enjoy the wonderful picnic kiosk during your trip." },
  "picnic line": { meaning: "picnic line (일상·여행 표현)", pos: "n.", phonetic: "/picnic line/", example: "Enjoy the wonderful picnic line during your trip." },
  "picnic lounge": { meaning: "picnic lounge (일상·여행 표현)", pos: "n.", phonetic: "/picnic lounge/", example: "Enjoy the wonderful picnic lounge during your trip." },
  "picnic market": { meaning: "picnic market (일상·여행 표현)", pos: "n.", phonetic: "/picnic market/", example: "Enjoy the wonderful picnic market during your trip." },
  "picnic mat": { meaning: "돗자리, 피크닉 매트", pos: "n.", phonetic: "/ˈpɪknɪk mæt/", example: "Spread a waterproof picnic mat on the lush park lawn." },
  "picnic pass": { meaning: "picnic pass (일상·여행 표현)", pos: "n.", phonetic: "/picnic pass/", example: "Enjoy the wonderful picnic pass during your trip." },
  "picnic platter": { meaning: "picnic platter (일상·여행 표현)", pos: "n.", phonetic: "/picnic platter/", example: "Enjoy the wonderful picnic platter during your trip." },
  "picnic room": { meaning: "picnic room (일상·여행 표현)", pos: "n.", phonetic: "/picnic room/", example: "Enjoy the wonderful picnic room during your trip." },
  "picnic shuttle": { meaning: "picnic shuttle (일상·여행 표현)", pos: "n.", phonetic: "/picnic shuttle/", example: "Enjoy the wonderful picnic shuttle during your trip." },
  "picnic special": { meaning: "picnic special (일상·여행 표현)", pos: "n.", phonetic: "/picnic special/", example: "Enjoy the wonderful picnic special during your trip." },
  "picnic spot": { meaning: "picnic spot (일상·여행 표현)", pos: "n.", phonetic: "/picnic spot/", example: "Enjoy the wonderful picnic spot during your trip." },
  "picnic station": { meaning: "picnic station (일상·여행 표현)", pos: "n.", phonetic: "/picnic station/", example: "Enjoy the wonderful picnic station during your trip." },
  "picnic suite": { meaning: "picnic suite (일상·여행 표현)", pos: "n.", phonetic: "/picnic suite/", example: "Enjoy the wonderful picnic suite during your trip." },
  "picnic table": { meaning: "picnic table (일상·여행 표현)", pos: "n.", phonetic: "/picnic table/", example: "Enjoy the wonderful picnic table during your trip." },
  "picnic ticket": { meaning: "picnic ticket (일상·여행 표현)", pos: "n.", phonetic: "/picnic ticket/", example: "Enjoy the wonderful picnic ticket during your trip." },
  "picnic tour": { meaning: "picnic tour (일상·여행 표현)", pos: "n.", phonetic: "/picnic tour/", example: "Enjoy the wonderful picnic tour during your trip." },
  "picnic trail": { meaning: "picnic trail (일상·여행 표현)", pos: "n.", phonetic: "/picnic trail/", example: "Enjoy the wonderful picnic trail during your trip." },
  "picnic view": { meaning: "picnic view (일상·여행 표현)", pos: "n.", phonetic: "/picnic view/", example: "Enjoy the wonderful picnic view during your trip." },
  "picnic walk": { meaning: "picnic walk (일상·여행 표현)", pos: "n.", phonetic: "/picnic walk/", example: "Enjoy the wonderful picnic walk during your trip." },
  "picture": { meaning: "사진, 그림; 상상하다", pos: "n./v.", phonetic: "/ˈpɪktʃər/", example: "A colorful picture of mountains." },
  "pig": { meaning: "돼지", pos: "n.", phonetic: "/pɪɡ/", example: "Pigs live on the farm." },
  "pillowcase": { meaning: "베개 커버", pos: "n.", phonetic: "/ˈpɪloʊkeɪs/", example: "The hotel housekeeper changed crisp white cotton pillowcases." },
  "pilot": { meaning: "조종사, 비행사; 조종하다", pos: "n./v.", phonetic: "/ˈpaɪlət/", example: "The airline pilot landed safely." },
  "pin code": { meaning: "비밀번호, PIN 번호", pos: "n.", phonetic: "/ˈpɪn koʊd/", example: "Enter your 4-digit card PIN code at the payment terminal." },
  "pink": { meaning: "분홍색의; 분홍색", pos: "a./n.", phonetic: "/pɪŋk/", example: "Beautiful pink cherry blossoms." },
  "pioneer": { meaning: "개척자, 선구자; 개척하다", pos: "n./v.", phonetic: "/ˌpaɪəˈnɪr/", example: "Pioneers in artificial intelligence." },
  "pita bread": { meaning: "피타 브레드, 주머니 빵", pos: "n.", phonetic: "/ˈpiːtə bred/", example: "Stuff warm roasted lamb and salad into soft pita bread." },
  "pizza": { meaning: "피자", pos: "n.", phonetic: "/ˈpiːtsə/", example: "Eat hot and cheesy pizza." },
  "place": { meaning: "장소, 곳, 위치; 놓다", pos: "n./v.", phonetic: "/pleɪs/", example: "This library is a quiet place to study." },
  "plague": { meaning: "전염병, 괴롭힘; 괴롭히다", pos: "n./v.", phonetic: "/pleɪɡ/", example: "The black plague in Europe." },
  "plane": { meaning: "비행기, 평면", pos: "n.", phonetic: "/pleɪn/", example: "Travel abroad by plane." },
  "planet": { meaning: "행성", pos: "n.", phonetic: "/ˈplænɪt/", example: "Earth is our precious blue planet." },
  "plant": { meaning: "식물, 공장; 심다", pos: "n./v.", phonetic: "/plænt/", example: "Water the green houseplants." },
  "platform number": { meaning: "승강장 번호, 플랫폼 번호", pos: "n.", phonetic: "/ˈplætfɔːrm ˈnʌmbər/", example: "Check your train's assigned platform number on the departure board." },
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
  "pork cutlet": { meaning: "돈가스, 포크 커틀릿", pos: "n.", phonetic: "/ˈpɔːrk ˈkʌtlət/", example: "Enjoy crunchy Japanese deep-fried pork cutlet with cabbage." },
  "portable": { meaning: "휴대용의, 간편한", pos: "a.", phonetic: "/ˈpɔːrtəbl/", example: "A portable mobile vocabulary app." },
  "portable charger": { meaning: "보조 배터리, 휴대용 충전기", pos: "n.", phonetic: "/ˌpɔːrtəbl ˈtʃɑːrdʒər/", example: "Carry a 10,000mAh portable charger on full-day walking tours." },
  "portable device": { meaning: "portable device 기기", pos: "n.", phonetic: "/portable device/", example: "Use the portable device for convenience in daily life." },
  "portable display": { meaning: "portable display 기기", pos: "n.", phonetic: "/portable display/", example: "Use the portable display for convenience in daily life." },
  "portable earphone": { meaning: "portable earphone 기기", pos: "n.", phonetic: "/portable earphone/", example: "Use the portable earphone for convenience in daily life." },
  "portable gadget": { meaning: "portable gadget 기기", pos: "n.", phonetic: "/portable gadget/", example: "Use the portable gadget for convenience in daily life." },
  "portable headset": { meaning: "portable headset 기기", pos: "n.", phonetic: "/portable headset/", example: "Use the portable headset for convenience in daily life." },
  "portable keyboard": { meaning: "portable keyboard 기기", pos: "n.", phonetic: "/portable keyboard/", example: "Use the portable keyboard for convenience in daily life." },
  "portable monitor": { meaning: "portable monitor 기기", pos: "n.", phonetic: "/portable monitor/", example: "Use the portable monitor for convenience in daily life." },
  "portable mouse": { meaning: "portable mouse 기기", pos: "n.", phonetic: "/portable mouse/", example: "Use the portable mouse for convenience in daily life." },
  "portable pointer": { meaning: "portable pointer 기기", pos: "n.", phonetic: "/portable pointer/", example: "Use the portable pointer for convenience in daily life." },
  "portable scanner": { meaning: "portable scanner 기기", pos: "n.", phonetic: "/portable scanner/", example: "Use the portable scanner for convenience in daily life." },
  "portable sensor": { meaning: "portable sensor 기기", pos: "n.", phonetic: "/portable sensor/", example: "Use the portable sensor for convenience in daily life." },
  "portable socket": { meaning: "portable socket 기기", pos: "n.", phonetic: "/portable socket/", example: "Use the portable socket for convenience in daily life." },
  "portable speaker": { meaning: "portable speaker 기기", pos: "n.", phonetic: "/portable speaker/", example: "Use the portable speaker for convenience in daily life." },
  "portable tracker": { meaning: "portable tracker 기기", pos: "n.", phonetic: "/portable tracker/", example: "Use the portable tracker for convenience in daily life." },
  "portion": { meaning: "부분, 몫, 1인분", pos: "n.", phonetic: "/ˈpɔːrʃn/", example: "Dedicate a portion of each day to study." },
  "portrait": { meaning: "초상화, 인물사진", pos: "n.", phonetic: "/ˈpɔːrtrət/", example: "Paint a realistic portrait." },
  "portray": { meaning: "묘사하다, 그리다", pos: "v.", phonetic: "/pɔːrˈtreɪ/", example: "Portray historical events accurately." },
  "pose": { meaning: "제기하다, 포즈를 취하다; 자세", pos: "v./n.", phonetic: "/poʊz/", example: "Pose an intriguing question." },
  "positive": { meaning: "긍정적인, 확실한", pos: "a.", phonetic: "/ˈpɑːzətɪv/", example: "Maintain a cheerful positive attitude." },
  "possess": { meaning: "소유하다, 지니다", pos: "v.", phonetic: "/pəˈzes/", example: "Possess a rich vocabulary." },
  "post": { meaning: "우편, 직책, 기둥; 게시하다", pos: "n./v.", phonetic: "/poʊst/", example: "Post a notice on the bulletin board." },
  "post office": { meaning: "우체국", pos: "n.", phonetic: "/ˈpoʊst ˌɔːfɪs/", example: "Mail overseas souvenir postcards from the central post office." },
  "postage stamp": { meaning: "우표", pos: "n.", phonetic: "/ˈpoʊstɪdʒ stæmp/", example: "Stick airmail postage stamps onto holiday postcards." },
  "postman": { meaning: "우체부, 집배원", pos: "n.", phonetic: "/ˈpoʊstmən/", example: "The friendly postman delivers mail." },
  "postpone": { meaning: "연기하다, 미루다", pos: "v.", phonetic: "/poʊˈspoʊn/", example: "Never postpone today's study until tomorrow." },
  "posture": { meaning: "자세, 태도; 자세를 취하다", pos: "n./v.", phonetic: "/ˈpɑːstʃər/", example: "Maintain good sitting posture while studying." },
  "pot roast": { meaning: "팟 로스트 (냄비 찜 요리)", pos: "n.", phonetic: "/ˈpɑːt roʊst/", example: "Slow cook tender beef pot roast with carrots and potatoes." },
  "potato": { meaning: "감자", pos: "n.", phonetic: "/pəˈteɪtoʊ/", example: "Bake sweet potatoes in the oven." },
  "potato chips": { meaning: "감자칩", pos: "n.", phonetic: "/pəˈteɪtoʊ tʃɪps/", example: "Munch on salty kettle-cooked potato chips during road trips." },
  "potential": { meaning: "잠재력, 가능성; 잠재적인", pos: "n./a.", phonetic: "/pəˈtenʃl/", example: "Unlock your full learning potential." },
  "poverty": { meaning: "빈곤, 가난", pos: "n.", phonetic: "/ˈpɑːvərti/", example: "Eradicate global poverty through education." },
  "power bank": { meaning: "보조배터리, 파워뱅크", pos: "n.", phonetic: "/ˈpaʊər bæŋk/", example: "Recharge your dying smartphone using a fast power bank." },
  "power outlet": { meaning: "전원 콘센트", pos: "n.", phonetic: "/ˈpaʊər ˈaʊtlet/", example: "Find an open power outlet at the airport waiting lounge." },
  "power strip": { meaning: "멀티탭, 멀티 콘센트", pos: "n.", phonetic: "/ˈpaʊər strɪp/", example: "Plug cameras and phones into a multi-port travel power strip." },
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
  "pressed juice": { meaning: "착즙 주스", pos: "n.", phonetic: "/ˌprest ˈdʒuːs/", example: "Drink 100% cold pressed green vegetable juice for vitality." },
  "presume": { meaning: "추정하다, 상정하다", pos: "v.", phonetic: "/prɪˈzuːm/", example: "Presume innocent until proven guilty." },
  "pretty": { meaning: "예쁜, 귀여운; 꽤, 매우", pos: "a./ad.", phonetic: "/ˈprɪti/", example: "A pretty flower blooms in spring." },
  "pretzel": { meaning: "프레첼", pos: "n.", phonetic: "/ˈpretsl/", example: "Enjoy a warm salted German pretzel with sweet mustard." },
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
  "prosciutto": { meaning: "프로슈토 (이탈리아 생햄)", pos: "n.", phonetic: "/proʊˈʃuːtoʊ/", example: "Wrap sweet cantaloupe melon slices in thin savory prosciutto." },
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
  "public transit": { meaning: "대중교통", pos: "n.", phonetic: "/ˌpʌblɪk ˈtrænzɪt/", example: "Navigate European capitals easily via efficient public transit." },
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
  "quiche": { meaning: "키슈 (프랑스식 에그 파이)", pos: "n.", phonetic: "/kiːʃ/", example: "Bake a warm spinach and bacon quiche for weekend brunch." },
  "quick": { meaning: "빠른, 신속한; 빨리", pos: "a./ad.", phonetic: "/kwɪk/", example: "Give a quick and accurate response." },
  "quick snack": { meaning: "간단한 간식", pos: "n.", phonetic: "/ˌkwɪk ˈsnæk/", example: "Grab a quick snack from the convenience store before class." },
  "quicken": { meaning: "빨라지다, 활기를 띠다", pos: "v.", phonetic: "/ˈkwɪkən/", example: "Daily practice quickens recall speed." },
  "quiet": { meaning: "조용한, 차분한; 침묵", pos: "a./n.", phonetic: "/ˈkwaɪət/", example: "Please keep quiet in the study hall." },
  "quietude": { meaning: "고요함, 평온", pos: "n.", phonetic: "/ˈkwaɪətuːd/", example: "Study in serene quietude." },
  "quilt": { meaning: "누비이불, 퀼트", pos: "n.", phonetic: "/kwɪlt/", example: "Stay warm under a handmade patchwork cotton quilt." },
  "quinoa": { meaning: "퀴노아 (슈퍼 곡물)", pos: "n.", phonetic: "/ˈkiːnwɑː/", example: "Toss cooked fluffy quinoa into a Mediterranean avocado salad." },
  "quiz": { meaning: "퀴즈, 간단한 시험; 묻다", pos: "n./v.", phonetic: "/kwɪz/", example: "Take a four-choice vocabulary quiz." },
  "quotation": { meaning: "인용, 견적", pos: "n.", phonetic: "/kwoʊˈteɪʃn/", example: "A famous inspirational quotation." },
  "quote": { meaning: "인용하다; 인용구", pos: "v./n.", phonetic: "/kwoʊt/", example: "Quote famous literature in your essay." },
  "rabbit": { meaning: "토끼", pos: "n.", phonetic: "/ˈræbɪt/", example: "Rabbits have long furry ears." },
  "radiant": { meaning: "빛나는, 환한", pos: "a.", phonetic: "/ˈreɪdiənt/", example: "A radiant smile of accomplishment." },
  "radiate": { meaning: "방출하다, 뿜어내다", pos: "v.", phonetic: "/ˈreɪdieɪt/", example: "Radiate confidence and joy." },
  "radical": { meaning: "근본적인, 급진적인", pos: "a.", phonetic: "/ˈrædɪkl/", example: "A radical positive transformation in habits." },
  "rail pass": { meaning: "철도 패스 (유레일 패스 등)", pos: "n.", phonetic: "/ˈreɪl pæs/", example: "Travel unlimited across European countries with an Eurail rail pass." },
  "rain": { meaning: "비; 비가 오다", pos: "n./v.", phonetic: "/reɪn/", example: "Take an umbrella when it starts to rain." },
  "rain boots": { meaning: "장화, 레인부츠", pos: "n.", phonetic: "/ˈreɪn buːts/", example: "Wear waterproof rubber rain boots on muddy trails." },
  "rain poncho": { meaning: "우비, 비옷", pos: "n.", phonetic: "/ˈreɪn ˈpɑːntʃoʊ/", example: "Keep an emergency rain poncho in your backpack." },
  "rainbow": { meaning: "무지개", pos: "n.", phonetic: "/ˈreɪnboʊ/", example: "A vivid seven-colored rainbow in the sky." },
  "raincoat": { meaning: "우비, 레인코트", pos: "n.", phonetic: "/ˈreɪnkoʊt/", example: "Zip up your hooded yellow raincoat before the storm starts." },
  "rally": { meaning: "집회, 결집; 결집하다", pos: "n./v.", phonetic: "/ˈræli/", example: "Students rally together for victory." },
  "ramen": { meaning: "라멘, 일본식 라면", pos: "n.", phonetic: "/ˈrɑːmən/", example: "Slurp hot tonkotsu pork broth ramen with soft-boiled egg." },
  "ranch dressing": { meaning: "랜치 드레싱", pos: "n.", phonetic: "/ˈræntʃ ˈdresɪŋ/", example: "Dip celery sticks and buffalo wings into creamy ranch dressing." },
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
  "rechargeable device": { meaning: "rechargeable device 기기", pos: "n.", phonetic: "/rechargeable device/", example: "Use the rechargeable device for convenience in daily life." },
  "rechargeable display": { meaning: "rechargeable display 기기", pos: "n.", phonetic: "/rechargeable display/", example: "Use the rechargeable display for convenience in daily life." },
  "rechargeable earphone": { meaning: "rechargeable earphone 기기", pos: "n.", phonetic: "/rechargeable earphone/", example: "Use the rechargeable earphone for convenience in daily life." },
  "rechargeable gadget": { meaning: "rechargeable gadget 기기", pos: "n.", phonetic: "/rechargeable gadget/", example: "Use the rechargeable gadget for convenience in daily life." },
  "rechargeable headset": { meaning: "rechargeable headset 기기", pos: "n.", phonetic: "/rechargeable headset/", example: "Use the rechargeable headset for convenience in daily life." },
  "rechargeable monitor": { meaning: "rechargeable monitor 기기", pos: "n.", phonetic: "/rechargeable monitor/", example: "Use the rechargeable monitor for convenience in daily life." },
  "rechargeable speaker": { meaning: "rechargeable speaker 기기", pos: "n.", phonetic: "/rechargeable speaker/", example: "Use the rechargeable speaker for convenience in daily life." },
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
  "red wine": { meaning: "레드 와인, 적포도주", pos: "n.", phonetic: "/ˌred ˈwaɪn/", example: "Savor a glass of full-bodied Cabernet Sauvignon red wine." },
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
  "refund policy": { meaning: "환불 규정, 환불 정책", pos: "n.", phonetic: "/ˈriːfʌnd ˈpɑːləsi/", example: "Read the airline ticket 24-hour full refund policy." },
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
  "remote control": { meaning: "리모컨, 원격 제어기", pos: "n.", phonetic: "/rɪˌmoʊt kənˈtroʊl/", example: "Use the bedside remote control to adjust air conditioning." },
  "remove": { meaning: "제거하다, 없애다, 옮기다", pos: "v.", phonetic: "/rɪˈmuːv/", example: "Remove wrong answers from the notebook." },
  "render": { meaning: "만들다, 제공하다, 표현하다", pos: "v.", phonetic: "/ˈrendər/", example: "Render fast and beautiful UI cards." },
  "renew": { meaning: "갱신하다, 재개하다", pos: "v.", phonetic: "/rɪˈnuː/", example: "Renew your passion for English." },
  "renovate": { meaning: "개조하다, 보수하다", pos: "v.", phonetic: "/ˈrenəveɪt/", example: "Renovate the campus library." },
  "renowned": { meaning: "유명한, 명성 있는", pos: "a.", phonetic: "/rɪˈnaʊnd/", example: "A world-renowned linguistic scholar." },
  "rental car": { meaning: "렌터카, 대여 차량", pos: "n.", phonetic: "/ˈrentl kɑːr/", example: "Return the rental car with a full tank of gasoline." },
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
  "resort basket": { meaning: "resort basket (일상·여행 표현)", pos: "n.", phonetic: "/resort basket/", example: "Enjoy the wonderful resort basket during your trip." },
  "resort booth": { meaning: "resort booth (일상·여행 표현)", pos: "n.", phonetic: "/resort booth/", example: "Enjoy the wonderful resort booth during your trip." },
  "resort breeze": { meaning: "resort breeze (일상·여행 표현)", pos: "n.", phonetic: "/resort breeze/", example: "Enjoy the wonderful resort breeze during your trip." },
  "resort buffet": { meaning: "resort buffet (일상·여행 표현)", pos: "n.", phonetic: "/resort buffet/", example: "Enjoy the wonderful resort buffet during your trip." },
  "resort cafe": { meaning: "resort cafe (일상·여행 표현)", pos: "n.", phonetic: "/resort cafe/", example: "Enjoy the wonderful resort cafe during your trip." },
  "resort card": { meaning: "resort card (일상·여행 표현)", pos: "n.", phonetic: "/resort card/", example: "Enjoy the wonderful resort card during your trip." },
  "resort corner": { meaning: "resort corner (일상·여행 표현)", pos: "n.", phonetic: "/resort corner/", example: "Enjoy the wonderful resort corner during your trip." },
  "resort counter": { meaning: "resort counter (일상·여행 표현)", pos: "n.", phonetic: "/resort counter/", example: "Enjoy the wonderful resort counter during your trip." },
  "resort deck": { meaning: "resort deck (일상·여행 표현)", pos: "n.", phonetic: "/resort deck/", example: "Enjoy the wonderful resort deck during your trip." },
  "resort express": { meaning: "resort express (일상·여행 표현)", pos: "n.", phonetic: "/resort express/", example: "Enjoy the wonderful resort express during your trip." },
  "resort fare": { meaning: "resort fare (일상·여행 표현)", pos: "n.", phonetic: "/resort fare/", example: "Enjoy the wonderful resort fare during your trip." },
  "resort fee": { meaning: "리조트 이용료 (추가 부과금)", pos: "n.", phonetic: "/rɪˈzɔːrt fiː/", example: "Check if the daily hotel rate includes the mandatory resort fee." },
  "resort guide": { meaning: "resort guide (일상·여행 표현)", pos: "n.", phonetic: "/resort guide/", example: "Enjoy the wonderful resort guide during your trip." },
  "resort kiosk": { meaning: "resort kiosk (일상·여행 표현)", pos: "n.", phonetic: "/resort kiosk/", example: "Enjoy the wonderful resort kiosk during your trip." },
  "resort line": { meaning: "resort line (일상·여행 표현)", pos: "n.", phonetic: "/resort line/", example: "Enjoy the wonderful resort line during your trip." },
  "resort lounge": { meaning: "resort lounge (일상·여행 표현)", pos: "n.", phonetic: "/resort lounge/", example: "Enjoy the wonderful resort lounge during your trip." },
  "resort market": { meaning: "resort market (일상·여행 표현)", pos: "n.", phonetic: "/resort market/", example: "Enjoy the wonderful resort market during your trip." },
  "resort pass": { meaning: "resort pass (일상·여행 표현)", pos: "n.", phonetic: "/resort pass/", example: "Enjoy the wonderful resort pass during your trip." },
  "resort platter": { meaning: "resort platter (일상·여행 표현)", pos: "n.", phonetic: "/resort platter/", example: "Enjoy the wonderful resort platter during your trip." },
  "resort room": { meaning: "resort room (일상·여행 표현)", pos: "n.", phonetic: "/resort room/", example: "Enjoy the wonderful resort room during your trip." },
  "resort shuttle": { meaning: "resort shuttle (일상·여행 표현)", pos: "n.", phonetic: "/resort shuttle/", example: "Enjoy the wonderful resort shuttle during your trip." },
  "resort special": { meaning: "resort special (일상·여행 표현)", pos: "n.", phonetic: "/resort special/", example: "Enjoy the wonderful resort special during your trip." },
  "resort spot": { meaning: "resort spot (일상·여행 표현)", pos: "n.", phonetic: "/resort spot/", example: "Enjoy the wonderful resort spot during your trip." },
  "resort station": { meaning: "resort station (일상·여행 표현)", pos: "n.", phonetic: "/resort station/", example: "Enjoy the wonderful resort station during your trip." },
  "resort suite": { meaning: "리조트 스위트룸", pos: "n.", phonetic: "/resort suite/", example: "Enjoy the wonderful resort suite during your trip." },
  "resort table": { meaning: "resort table (일상·여행 표현)", pos: "n.", phonetic: "/resort table/", example: "Enjoy the wonderful resort table during your trip." },
  "resort ticket": { meaning: "resort ticket (일상·여행 표현)", pos: "n.", phonetic: "/resort ticket/", example: "Enjoy the wonderful resort ticket during your trip." },
  "resort tour": { meaning: "resort tour (일상·여행 표현)", pos: "n.", phonetic: "/resort tour/", example: "Enjoy the wonderful resort tour during your trip." },
  "resort trail": { meaning: "resort trail (일상·여행 표현)", pos: "n.", phonetic: "/resort trail/", example: "Enjoy the wonderful resort trail during your trip." },
  "resort view": { meaning: "resort view (일상·여행 표현)", pos: "n.", phonetic: "/resort view/", example: "Enjoy the wonderful resort view during your trip." },
  "resort walk": { meaning: "resort walk (일상·여행 표현)", pos: "n.", phonetic: "/resort walk/", example: "Enjoy the wonderful resort walk during your trip." },
  "resource": { meaning: "자원, 재원, 수단", pos: "n.", phonetic: "/ˈriːsɔːrs/", example: "Use rich online educational resources." },
  "respect": { meaning: "존경하다; 존경, 측면", pos: "v./n.", phonetic: "/rɪˈspekt/", example: "Respect teachers, peers, and parents." },
  "respond": { meaning: "응답하다, 반응하다", pos: "v.", phonetic: "/rɪˈspɑːnd/", example: "Respond promptly to quiz prompts." },
  "response": { meaning: "응답, 반응, 대답", pos: "n.", phonetic: "/rɪˈspɑːns/", example: "Immediate feedback response." },
  "responsible": { meaning: "책임이 있는, 신뢰할 수 있는", pos: "a.", phonetic: "/rɪˈspɑːnsəbl/", example: "Be responsible for your own education." },
  "rest": { meaning: "쉬다, 휴식하다; 나머지, 휴식", pos: "v./n.", phonetic: "/rest/", example: "Take a five-minute rest after studying." },
  "rest area": { meaning: "고속도로 휴게소, 쉼터", pos: "n.", phonetic: "/ˈrest ˈeriə/", example: "Pull over at the highway rest area for coffee and restrooms." },
  "restaurant": { meaning: "식당, 레스토랑", pos: "n.", phonetic: "/ˈrestrɑːnt/", example: "Enjoy dinner at the Italian restaurant." },
  "restaurant reservation": { meaning: "식당 예약", pos: "n.", phonetic: "/ˈrestrɑːnt ˌrezərˈveɪʃn/", example: "Confirm your 7 PM table restaurant reservation online." },
  "restore": { meaning: "복원하다, 회복시키다", pos: "v.", phonetic: "/rɪˈstɔːr/", example: "Restore your energy with sound sleep." },
  "restrict": { meaning: "제한하다, 한정하다", pos: "v.", phonetic: "/rɪˈstrɪkt/", example: "Restrict smartphone screen time." },
  "restroom": { meaning: "화장실", pos: "n.", phonetic: "/ˈrestruːm/", example: "Excuse me, where is the nearest public restroom?" },
  "result": { meaning: "결과, 결실; 생기다, 귀결되다", pos: "n./v.", phonetic: "/rɪˈzʌlt/", example: "Hard work yields rewarding results." },
  "resume": { meaning: "재개하다; 이력서", pos: "v./n.", phonetic: "/rɪˈzuːm/", example: "Resume study right after a break." },
  "retain": { meaning: "유지하다, 보유하다, 기억하다", pos: "v.", phonetic: "/rɪˈteɪn/", example: "Retain vocabulary through daily flashcards." },
  "retire": { meaning: "은퇴하다, 퇴직하다", pos: "v.", phonetic: "/rɪˈtaɪər/", example: "Retire after forty years of teaching." },
  "retreat": { meaning: "후퇴하다, 물러나다; 수련회", pos: "v./n.", phonetic: "/rɪˈtriːt/", example: "Never retreat in the face of difficulty." },
  "retrieve": { meaning: "되찾아오다, 검색하다", pos: "v.", phonetic: "/rɪˈtriːv/", example: "Retrieve vocabulary definitions instantly." },
  "return ticket": { meaning: "왕복 승차권", pos: "n.", phonetic: "/rɪˈtɜːrn ˈtɪkɪt/", example: "Buy a same-day discount return ticket for the commuter train." },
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
  "ribeye": { meaning: "립아이, 꽃등심 스테이크", pos: "n.", phonetic: "/ˈrɪbaɪ/", example: "Order a medium-rare grilled ribeye steak with asparagus." },
  "rice": { meaning: "쌀, 밥, 벼", pos: "n.", phonetic: "/raɪs/", example: "Eat steamed white rice with kimchi." },
  "rice bowl": { meaning: "덮밥, 밥공기", pos: "n.", phonetic: "/ˈraɪs boʊl/", example: "Enjoy a savory Japanese teriyaki salmon rice bowl." },
  "rice cake": { meaning: "떡, 쌀과자", pos: "n.", phonetic: "/ˈraɪs keɪk/", example: "Eat spicy stir-fried tteokbokki rice cakes in Seoul." },
  "rice noodles": { meaning: "쌀국수 면", pos: "n.", phonetic: "/ˈraɪs ˈnuːdlz/", example: "Soak tender rice noodles in rich Vietnamese beef broth." },
  "rich": { meaning: "부유한, 풍부한, 기름진", pos: "a.", phonetic: "/rɪtʃ/", example: "Books make your mind rich with wisdom." },
  "ride": { meaning: "타다, 승차하다; 승차, 놀이기구", pos: "v./n.", phonetic: "/raɪd/", example: "Ride a bicycle along the river path." },
  "ridiculous": { meaning: "말도 안 되는, 터무니없는", pos: "a.", phonetic: "/rɪˈdɪkjələs/", example: "A ridiculous and funny mistake." },
  "rigid": { meaning: "엄격한, 완고한, 굳은", pos: "a.", phonetic: "/ˈrɪdʒɪd/", example: "Avoid rigid and closed-minded thinking." },
  "ring": { meaning: "반지, 고리, 종소리; 울리다", pos: "n./v.", phonetic: "/rɪŋ/", example: "The phone rings loudly." },
  "risk": { meaning: "위험, 모험; 위험을 무릅쓰다", pos: "n./v.", phonetic: "/rɪsk/", example: "Take calculated academic risks." },
  "risotto": { meaning: "리소토", pos: "n.", phonetic: "/rɪˈzɔːtoʊ/", example: "Stir creamy wild mushroom and parmesan cheese risotto." },
  "rival": { meaning: "경쟁자, 라이벌; 경쟁하다", pos: "n./v.", phonetic: "/ˈraɪvl/", example: "Friendly competition with your study rival." },
  "river": { meaning: "강, 하천", pos: "n.", phonetic: "/ˈrɪvər/", example: "The Han River flows through Seoul." },
  "road": { meaning: "길, 도로, 경로", pos: "n.", phonetic: "/roʊd/", example: "Walk safely along the road." },
  "road trip": { meaning: "자동차 여행, 로드트립", pos: "n.", phonetic: "/ˈroʊd trɪp/", example: "Play upbeat road trip playlists while driving along the coast." },
  "roast beef": { meaning: "로스트비프 (오븐 구이 쇠고기)", pos: "n.", phonetic: "/ˌroʊst ˈbiːf/", example: "Slice tender juicy roast beef with horseradish cream." },
  "roast chicken": { meaning: "로스트 치킨, 닭 오븐구이", pos: "n.", phonetic: "/ˌroʊst ˈtʃɪkɪn/", example: "Season whole roast chicken with rosemary and garlic butter." },
  "roasted beef": { meaning: "roasted beef 요리", pos: "n.", phonetic: "/roasted beef/", example: "Order delicious roasted beef at the restaurant." },
  "roasted bread": { meaning: "roasted bread 요리", pos: "n.", phonetic: "/roasted bread/", example: "Order delicious roasted bread at the restaurant." },
  "roasted burger": { meaning: "roasted burger 요리", pos: "n.", phonetic: "/roasted burger/", example: "Order delicious roasted burger at the restaurant." },
  "roasted chicken": { meaning: "roasted chicken 요리", pos: "n.", phonetic: "/roasted chicken/", example: "Order delicious roasted chicken at the restaurant." },
  "roasted crepe": { meaning: "roasted crepe 요리", pos: "n.", phonetic: "/roasted crepe/", example: "Order delicious roasted crepe at the restaurant." },
  "roasted curry": { meaning: "roasted curry 요리", pos: "n.", phonetic: "/roasted curry/", example: "Order delicious roasted curry at the restaurant." },
  "roasted noodle": { meaning: "roasted noodle 요리", pos: "n.", phonetic: "/roasted noodle/", example: "Order delicious roasted noodle at the restaurant." },
  "roasted pasta": { meaning: "roasted pasta 요리", pos: "n.", phonetic: "/roasted pasta/", example: "Order delicious roasted pasta at the restaurant." },
  "roasted pizza": { meaning: "roasted pizza 요리", pos: "n.", phonetic: "/roasted pizza/", example: "Order delicious roasted pizza at the restaurant." },
  "roasted pork": { meaning: "roasted pork 요리", pos: "n.", phonetic: "/roasted pork/", example: "Order delicious roasted pork at the restaurant." },
  "roasted rice": { meaning: "roasted rice 요리", pos: "n.", phonetic: "/roasted rice/", example: "Order delicious roasted rice at the restaurant." },
  "roasted salad": { meaning: "roasted salad 요리", pos: "n.", phonetic: "/roasted salad/", example: "Order delicious roasted salad at the restaurant." },
  "roasted salmon": { meaning: "roasted salmon 요리", pos: "n.", phonetic: "/roasted salmon/", example: "Order delicious roasted salmon at the restaurant." },
  "roasted sandwich": { meaning: "roasted sandwich 요리", pos: "n.", phonetic: "/roasted sandwich/", example: "Order delicious roasted sandwich at the restaurant." },
  "roasted shrimp": { meaning: "roasted shrimp 요리", pos: "n.", phonetic: "/roasted shrimp/", example: "Order delicious roasted shrimp at the restaurant." },
  "roasted soup": { meaning: "roasted soup 요리", pos: "n.", phonetic: "/roasted soup/", example: "Order delicious roasted soup at the restaurant." },
  "roasted taco": { meaning: "roasted taco 요리", pos: "n.", phonetic: "/roasted taco/", example: "Order delicious roasted taco at the restaurant." },
  "roasted tofu": { meaning: "roasted tofu 요리", pos: "n.", phonetic: "/roasted tofu/", example: "Order delicious roasted tofu at the restaurant." },
  "roasted veggie": { meaning: "roasted veggie 요리", pos: "n.", phonetic: "/roasted veggie/", example: "Order delicious roasted veggie at the restaurant." },
  "roasted waffle": { meaning: "roasted waffle 요리", pos: "n.", phonetic: "/roasted waffle/", example: "Order delicious roasted waffle at the restaurant." },
  "robe": { meaning: "가운, 목욕 가운", pos: "n.", phonetic: "/roʊb/", example: "Slip into a plush terrycloth hotel bath robe." },
  "robust": { meaning: "강건한, 튼튼한, 탄탄한", pos: "a.", phonetic: "/roʊˈbʌst/", example: "Build a robust 3,000 word vocabulary." },
  "role": { meaning: "역할, 임무, 배역", pos: "n.", phonetic: "/roʊl/", example: "Play an active leadership role." },
  "rooftop bar": { meaning: "루프탑 바, 옥상 바", pos: "n.", phonetic: "/ˈruːftɑːp bɑːr/", example: "Admire illuminated skyline night views from the rooftop bar." },
  "room": { meaning: "방, 공간, 여지", pos: "n.", phonetic: "/ruːm/", example: "Keep your study room neat and clean." },
  "room card": { meaning: "객실 카드키", pos: "n.", phonetic: "/ˈruːm kɑːrd/", example: "Keep your electronic room card away from magnets." },
  "room rate": { meaning: "객실 요금, 숙박료", pos: "n.", phonetic: "/ˈruːm reɪt/", example: "Compare seasonal room rates across different travel websites." },
  "room service": { meaning: "룸서비스", pos: "n.", phonetic: "/ˈruːm ˌsɜːrvɪs/", example: "Order late-night burger and fries via room service." },
  "room temperature": { meaning: "실온, 상온", pos: "n.", phonetic: "/ˌruːm ˈtemprətʃər/", example: "Let the cheese come to room temperature before serving." },
  "roommate": { meaning: "룸메이트, 방 동거인", pos: "n.", phonetic: "/ˈruːmmeɪt/", example: "Share apartment rent equally with a friendly roommate." },
  "rope": { meaning: "밧줄, 로프, 줄", pos: "n.", phonetic: "/roʊp/", example: "Jump rope for ten minutes every day." },
  "rose": { meaning: "장미", pos: "n.", phonetic: "/roʊz/", example: "Red roses bloom in June." },
  "rotate": { meaning: "회전하다, 교대하다", pos: "v.", phonetic: "/ˈroʊteɪt/", example: "Earth rotates once every twenty-four hours." },
  "rough": { meaning: "거친, 대략의, 험한", pos: "a.", phonetic: "/rʌf/", example: "Draft a rough outline first." },
  "round-trip": { meaning: "왕복의", pos: "a.", phonetic: "/ˌraʊnd ˈtrɪp/", example: "Book a round-trip shuttle bus ticket to the theme park." },
  "routine": { meaning: "일상, 루틴; 정례적인", pos: "n./a.", phonetic: "/ruːˈtiːn/", example: "Establish a productive morning study routine." },
  "row": { meaning: "행, 줄, 열; 노를 젓다", pos: "n./v.", phonetic: "/roʊ/", example: "Sit in the front row of the classroom." },
  "royal": { meaning: "왕실의, 국왕의, 성대한", pos: "a.", phonetic: "/ˈrɔɪəl/", example: "The history of the royal dynasty." },
  "royalty": { meaning: "왕족, 저작권료", pos: "n.", phonetic: "/ˈrɔɪəlti/", example: "Royal kings and queens in history." },
  "ruin": { meaning: "망치다, 파멸시키다; 폐허", pos: "v./n.", phonetic: "/ˈruːɪn/", example: "Don't let procrastination ruin your goals." },
  "rule": { meaning: "규칙, 원칙; 지배하다", pos: "n./v.", phonetic: "/ruːl/", example: "Follow basic classroom rules." },
  "run": { meaning: "달리다, 뛰다, 운영하다", pos: "v.", phonetic: "/rʌn/", example: "Run in the park every morning." },
  "running shoes": { meaning: "러닝화, 운동화", pos: "n.", phonetic: "/ˈrʌnɪŋ ʃuːz/", example: "Lace up cushioned running shoes for your morning jog." },
  "rural": { meaning: "시골의, 농촌의", pos: "a.", phonetic: "/ˈrʊrəl/", example: "Peaceful rural school communities." },
  "sacred": { meaning: "성스러운, 신성한", pos: "a.", phonetic: "/ˈseɪkrɪd/", example: "Education is a sacred responsibility." },
  "sacrifice": { meaning: "희생하다; 희생, 제물", pos: "v./n.", phonetic: "/ˈsækrɪfaɪs/", example: "Parents sacrifice for children's future." },
  "sad": { meaning: "슬픈, 가련한, 애석한", pos: "a.", phonetic: "/sæd/", example: "Comfort your sad friend." },
  "safeguard": { meaning: "보호하다; 보호 장치", pos: "v./n.", phonetic: "/ˈseɪfɡɑːrd/", example: "Safeguard personal student data." },
  "safety": { meaning: "안전, 안전성", pos: "n.", phonetic: "/ˈseɪfti/", example: "Prioritize school safety." },
  "sagacity": { meaning: "현명함, 총명", pos: "n.", phonetic: "/səˈɡæsəti/", example: "Grandparents give advice with sagacity." },
  "sailor": { meaning: "선원, 항해사", pos: "n.", phonetic: "/ˈseɪlər/", example: "The brave sailor steered the ship." },
  "salad": { meaning: "샐러드", pos: "n.", phonetic: "/ˈsæləd/", example: "Eat fresh green vegetable salad." },
  "salad bar": { meaning: "샐러드바", pos: "n.", phonetic: "/ˈsæləd bɑːr/", example: "Fill your plate with fresh greens and toppings at the salad bar." },
  "salad bowl": { meaning: "샐러드 볼, 큰 샐러드 그릇", pos: "n.", phonetic: "/ˈsæləd boʊl/", example: "Toss colorful seasonal vegetables inside a wooden salad bowl." },
  "salary": { meaning: "급여, 월급, 봉급", pos: "n.", phonetic: "/ˈsæləri/", example: "Earn a respectable monthly salary." },
  "salmon roll": { meaning: "연어 롤 (초밥)", pos: "n.", phonetic: "/ˈsæmən roʊl/", example: "Order fresh avocado and spicy salmon sushi rolls." },
  "salt": { meaning: "소금, 염분", pos: "n.", phonetic: "/sɔːlt/", example: "Add a pinch of salt to the soup." },
  "salt shaker": { meaning: "소금통", pos: "n.", phonetic: "/ˈsɔːlt ˈʃeɪkər/", example: "Pass the ceramic salt shaker across the dining table." },
  "salute": { meaning: "경례하다; 경례, 인사", pos: "v./n.", phonetic: "/səˈluːt/", example: "Salute heroes who serve society." },
  "sample": { meaning: "표본, 샘플; 시식하다", pos: "n./v.", phonetic: "/ˈsæmpl/", example: "A representative sample of words." },
  "sample size": { meaning: "샘플 크기, 미니어처", pos: "n.", phonetic: "/ˈsæmpl saɪz/", example: "Pack travel sample size shampoos inside your toiletry kit." },
  "sanction": { meaning: "제재, 허가; 제재를 가하다", pos: "n./v.", phonetic: "/ˈsæŋkʃn/", example: "Economic sanctions against violators." },
  "sanctuary": { meaning: "안식처, 보호구역", pos: "n.", phonetic: "/ˈsæŋktʃueri/", example: "A peaceful wildlife nature sanctuary." },
  "sand": { meaning: "모래, 모래사장", pos: "n.", phonetic: "/sænd/", example: "Walk barefoot on the warm beach sand." },
  "sandals": { meaning: "샌들", pos: "n.", phonetic: "/ˈsændlz/", example: "Wear comfortable leather sandals on warm summer walks." },
  "sandwich": { meaning: "샌드위치", pos: "n.", phonetic: "/ˈsænwɪtʃ/", example: "Pack a delicious ham and cheese sandwich." },
  "sashimi": { meaning: "사시미, 생선회", pos: "n.", phonetic: "/səˈʃiːmi/", example: "Dip fresh tuna and yellowtail sashimi into soy sauce." },
  "satellite": { meaning: "위성, 인공위성", pos: "n.", phonetic: "/ˈsætəlaɪt/", example: "Satellites transmit global communication." },
  "satisfaction": { meaning: "만족, 만족감", pos: "n.", phonetic: "/ˌsætɪsˈfækʃn/", example: "Feel deep satisfaction after mastering 3,000 words!" },
  "satisfy": { meaning: "만족시키다, 충족하다", pos: "v.", phonetic: "/ˈsætɪsfaɪ/", example: "Satisfy all graduation criteria." },
  "scale": { meaning: "규모, 척도, 음계; 오르다", pos: "n./v.", phonetic: "/skeɪl/", example: "A large-scale vocabulary learning system." },
  "scallops": { meaning: "가리비 관자", pos: "n.", phonetic: "/ˈskɑːləps/", example: "Sear plump sea scallops in garlic and white wine butter." },
  "scandal": { meaning: "추문, 스캔들, 수치", pos: "n.", phonetic: "/ˈskændl/", example: "Avoid unethical scandals." },
  "scarce": { meaning: "부족한, 희귀한", pos: "a.", phonetic: "/skers/", example: "Clean water is scarce in droughts." },
  "scare": { meaning: "겁주다, 놀라게 하다; 공포", pos: "v./n.", phonetic: "/sker/", example: "Don't be scared of long reading passages." },
  "scarf": { meaning: "목도리, 스카프", pos: "n.", phonetic: "/skɑːrf/", example: "Wrap a warm cashmere scarf snugly around your neck." },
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
  "scone": { meaning: "스콘 (영국식 빵)", pos: "n.", phonetic: "/skoʊn/", example: "Spread clotted cream and strawberry jam on warm buttery scones." },
  "scope": { meaning: "범위, 시야; 살피다", pos: "n./v.", phonetic: "/skoʊp/", example: "Expand the scope of your vocabulary." },
  "score": { meaning: "점수, 득점, 악보; 득점하다", pos: "n./v.", phonetic: "/skɔːr/", example: "Achieve a perfect score on the quiz." },
  "scrambled eggs": { meaning: "스크램블드에그", pos: "n.", phonetic: "/ˌskræmbld ˈeɡz/", example: "Cook soft creamy scrambled eggs with butter and chives." },
  "screen": { meaning: "화면, 스크린, 차폐막; 가리다", pos: "n./v.", phonetic: "/skriːn/", example: "Look away from the screen to rest your eyes." },
  "script": { meaning: "대본, 문자; 대본을 쓰다", pos: "n./v.", phonetic: "/skrɪpt/", example: "Read the dramatic English dialogue script." },
  "scuba diving": { meaning: "스쿠버 다이빙", pos: "n.", phonetic: "/ˈskuːbə ˈdaɪvɪŋ/", example: "Explore coral reefs while scuba diving in tropical waters." },
  "sculpture": { meaning: "조각, 조각품", pos: "n.", phonetic: "/ˈskʌlptʃər/", example: "Admire ancient marble sculptures." },
  "sea": { meaning: "바다, 해양", pos: "n.", phonetic: "/siː/", example: "Sail across the vast blue sea." },
  "seafood platter": { meaning: "해산물 모둠 요리", pos: "n.", phonetic: "/ˈsiːfuːd ˈplætər/", example: "Share a chilled oyster and crab seafood platter." },
  "search": { meaning: "검색, 탐색, 수색; 찾다", pos: "n./v.", phonetic: "/sɜːrtʃ/", example: "Search for synonyms in the dictionary." },
  "season": { meaning: "계절, 시기; 양념하다", pos: "n./v.", phonetic: "/ˈsiːzn/", example: "Spring is my favorite season." },
  "season pass": { meaning: "시즌권, 정기 이용권", pos: "n.", phonetic: "/ˈsiːzn pæs/", example: "Buy a winter ski resort season pass for unlimited access." },
  "seat": { meaning: "좌석, 자리; 앉히다", pos: "n./v.", phonetic: "/siːt/", example: "Take a seat near the window." },
  "seatbelt": { meaning: "안전벨트", pos: "n.", phonetic: "/ˈsiːtbelt/", example: "Fasten your seatbelt securely when the sign illuminates." },
  "sector": { meaning: "부문, 분야, 구역", pos: "n.", phonetic: "/ˈsektər/", example: "The public and private education sectors." },
  "secure": { meaning: "안전한, 확고한; 확보하다", pos: "a./v.", phonetic: "/sɪˈkjʊr/", example: "Secure a top grade on the final exam." },
  "security": { meaning: "보안, 안전, 안도감", pos: "n.", phonetic: "/səˈkjʊrəti/", example: "Maintain digital safety and security." },
  "security check": { meaning: "보안 검색", pos: "n.", phonetic: "/sɪˈkjʊrəti tʃek/", example: "Place laptops into plastic bins for the airport security check." },
  "see": { meaning: "보다, 만나다, 알다", pos: "v.", phonetic: "/siː/", example: "See you again tomorrow!" },
  "seek": { meaning: "찾다, 추구하다", pos: "v.", phonetic: "/siːk/", example: "Seek knowledge and wisdom." },
  "segment": { meaning: "부분, 조각, 구획; 나누다", pos: "n./v.", phonetic: "/ˈseɡmənt/", example: "A ten-word study segment." },
  "seize": { meaning: "붙잡다, 장악하다, 포착하다", pos: "v.", phonetic: "/siːz/", example: "Seize the day and study hard." },
  "seldom": { meaning: "좀처럼 ~않는, 드물게", pos: "ad.", phonetic: "/ˈseldəm/", example: "He seldom skips his daily review." },
  "select": { meaning: "선택하다, 선발하다; 엄선된", pos: "v./a.", phonetic: "/sɪˈlekt/", example: "Select the most accurate English translation." },
  "self-check-in": { meaning: "무인 탑승수속, 셀프 체크인", pos: "n.", phonetic: "/ˌself ˈtʃek ɪn/", example: "Print baggage tags fast at the self-check-in kiosk." },
  "selfie stick": { meaning: "셀카봉", pos: "n.", phonetic: "/ˈselfi stɪk/", example: "Extend your bluetooth selfie stick to capture group photos." },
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
  "service charge": { meaning: "봉사료, 서비스 요금", pos: "n.", phonetic: "/ˈsɜːrvɪs tʃɑːrdʒ/", example: "A 10% service charge is included in your restaurant bill." },
  "session": { meaning: "시간, 기간, 회기", pos: "n.", phonetic: "/ˈseʃn/", example: "Complete a 10-question quiz session." },
  "set menu": { meaning: "세트 메뉴, 정식", pos: "n.", phonetic: "/ˈset ˈmenjuː/", example: "Order a 3-course lunch set menu with soup and dessert." },
  "settle": { meaning: "정착하다, 해결하다, 가라앉다", pos: "v.", phonetic: "/ˈsetl/", example: "Settle disputes peacefully." },
  "severe": { meaning: "심각한, 엄격한, 극심한", pos: "a.", phonetic: "/sɪˈvɪr/", example: "Overcome severe test anxiety." },
  "shallow": { meaning: "얕은, 피상적인", pos: "a.", phonetic: "/ˈʃæloʊ/", example: "Shallow understanding fades quickly." },
  "shampoo": { meaning: "샴푸", pos: "n.", phonetic: "/ʃæmˈpuː/", example: "Lather with refreshing peppermint scented hair shampoo." },
  "sharp": { meaning: "날카로운, 예리한, 급격한", pos: "a.", phonetic: "/ʃɑːrp/", example: "Use a sharp pencil for handwriting." },
  "shaving cream": { meaning: "셰이빙 폼, 면도 크림", pos: "n.", phonetic: "/ˈʃeɪvɪŋ kriːm/", example: "Spread smooth moisturizing shaving cream before shaving." },
  "sheet mask": { meaning: "시트 마스크팩", pos: "n.", phonetic: "/ˈʃiːt mæsk/", example: "Hydrate sun-exposed skin with an aloe sheet mask." },
  "shelter": { meaning: "피난처, 쉼터; 보호하다", pos: "n./v.", phonetic: "/ˈʃeltər/", example: "Seek shelter from the heavy rain." },
  "shield": { meaning: "방패, 보호물; 보호하다", pos: "n./v.", phonetic: "/ʃiːld/", example: "Shield eyes from strong sunlight." },
  "shift": { meaning: "이동하다, 바꾸다; 변화, 교대", pos: "v./n.", phonetic: "/ʃɪft/", example: "Shift your focus to vocabulary mastery." },
  "shine": { meaning: "빛나다, 반짝이다; 광택", pos: "v./n.", phonetic: "/ʃaɪn/", example: "Stars shine in the clear night sky." },
  "ship": { meaning: "배, 선박; 수송하다", pos: "n./v.", phonetic: "/ʃɪp/", example: "A large passenger ship in the harbor." },
  "shirt": { meaning: "셔츠, 윗옷", pos: "n.", phonetic: "/ʃɜːrt/", example: "Iron your clean white shirt." },
  "shoe": { meaning: "신발, 구두", pos: "n.", phonetic: "/ʃuː/", example: "Tie your shoelaces tightly." },
  "shop": { meaning: "가게, 상점; 쇼핑하다", pos: "n./v.", phonetic: "/ʃɑːp/", example: "Buy stationery at the school shop." },
  "shopping bag": { meaning: "쇼핑백, 쇼핑 봉투", pos: "n.", phonetic: "/ˈʃɑːpɪŋ bæɡ/", example: "Carry purchases home inside a sturdy paper shopping bag." },
  "shopping district": { meaning: "쇼핑가, 상업 지구", pos: "n.", phonetic: "/ˈʃɑːpɪŋ ˈdɪstrɪkt/", example: "Explore luxury fashion boutiques in the shopping district." },
  "short": { meaning: "짧은, 키가 작은, 부족한", pos: "a.", phonetic: "/ʃɔːrt/", example: "Take a short refreshing break." },
  "shortage": { meaning: "부족, 결핍", pos: "n.", phonetic: "/ˈʃɔːrtɪdʒ/", example: "Water shortages during drought." },
  "shoulder": { meaning: "어깨; 짊어지다", pos: "n./v.", phonetic: "/ˈʃoʊldər/", example: "Carry your school bag over your shoulder." },
  "shout": { meaning: "소리치다, 외치다; 함성", pos: "v./n.", phonetic: "/ʃaʊt/", example: "Cheer and shout for your team." },
  "show": { meaning: "보여주다; 쇼, 공연", pos: "v./n.", phonetic: "/ʃoʊ/", example: "Show your homework to the teacher." },
  "shower cap": { meaning: "샤워 캡, 목욕 모자", pos: "n.", phonetic: "/ˈʃaʊər kæp/", example: "Wear a waterproof plastic shower cap to keep hair dry." },
  "shower curtain": { meaning: "샤워 커튼", pos: "n.", phonetic: "/ˈʃaʊər ˈkɜːrtn/", example: "Pull the shower curtain closed inside the bathtub." },
  "shower gel": { meaning: "샤워젤, 바디워시", pos: "n.", phonetic: "/ˈʃaʊər dʒel/", example: "Wash with foaming citrus scented shower gel." },
  "shrink": { meaning: "줄어들다, 오그라들다, 움츠러들다", pos: "v.", phonetic: "/ʃrɪŋk/", example: "Wool sweaters shrink in hot water." },
  "sibling": { meaning: "형제자매, 동기", pos: "n.", phonetic: "/ˈsɪblɪŋ/", example: "Help siblings with their homework." },
  "sick": { meaning: "아픈, 병든, 메스꺼운", pos: "a.", phonetic: "/sɪk/", example: "Rest at home when you feel sick." },
  "side": { meaning: "옆, 측면, 편; 편들다", pos: "n./v.", phonetic: "/saɪd/", example: "Stand by my side." },
  "side dish": { meaning: "곁들임 요리, 반찬, 사이드 메뉴", pos: "n.", phonetic: "/ˈsaɪd dɪʃ/", example: "Pick french fries or steamed veggies as your side dish." },
  "side order": { meaning: "사이드 주문", pos: "n.", phonetic: "/ˈsaɪd ˈɔːrdər/", example: "Add a side order of onion rings with your cheeseburger." },
  "sightseeing bus": { meaning: "관광 버스", pos: "n.", phonetic: "/ˈsaɪtsiːɪŋ bʌs/", example: "Board the double-decker open-top sightseeing bus." },
  "signal": { meaning: "신호; 신호를 보내다", pos: "n./v.", phonetic: "/ˈsɪɡnəl/", example: "A green signal to begin the quiz." },
  "signature": { meaning: "서명, 특징", pos: "n.", phonetic: "/ˈsɪɡnətʃər/", example: "Sign your name with a neat signature." },
  "significant": { meaning: "중요한, 상당한, 의미 있는", pos: "a.", phonetic: "/sɪɡˈnɪfɪkənt/", example: "Make significant academic progress." },
  "sim card": { meaning: "유심 카드, SIM 카드", pos: "n.", phonetic: "/ˈsɪm kɑːrd/", example: "Purchase a prepaid travel data SIM card at the airport." },
  "similar": { meaning: "유사한, 비슷한", pos: "a.", phonetic: "/ˈsɪmɪlər/", example: "The two cultures are similar." },
  "simple": { meaning: "단순한, 간단한, 소박한", pos: "a.", phonetic: "/ˈsɪmpl/", example: "Simple daily habits bring great triumphs." },
  "simulate": { meaning: "시뮬레이션하다, 모의실험하다, 흉내 내다", pos: "v.", phonetic: "/ˈsɪmjuleɪt/", example: "Simulate real exam conditions." },
  "simultaneous": { meaning: "동시의, 동시 일어나는", pos: "a.", phonetic: "/ˌsaɪmlˈteɪniəs/", example: "Simultaneous interpretation of English." },
  "sincere": { meaning: "진실한, 진심 어린", pos: "a.", phonetic: "/sɪnˈsɪr/", example: "Offer sincere praise to classmates." },
  "sing": { meaning: "노래하다, 지저귀다", pos: "v.", phonetic: "/sɪŋ/", example: "Sing happy songs together." },
  "singer": { meaning: "가수, 성악가", pos: "n.", phonetic: "/ˈsɪŋər/", example: "A famous pop music singer." },
  "single room": { meaning: "싱글룸, 1인실", pos: "n.", phonetic: "/ˌsɪŋɡl ˈruːm/", example: "Book a quiet, budget-friendly single room for your solo trip." },
  "singular": { meaning: "단수의, 뛰어난, 독특한", pos: "a.", phonetic: "/ˈsɪŋɡjələr/", example: "Distinguish between singular and plural nouns." },
  "sister": { meaning: "자매, 언니, 누나, 여동생", pos: "n.", phonetic: "/ˈsɪstər/", example: "My older sister helps me with math." },
  "sit": { meaning: "앉다, 착석하다", pos: "v.", phonetic: "/sɪt/", example: "Sit down comfortably." },
  "site": { meaning: "장소, 부지, 사이트", pos: "n.", phonetic: "/saɪt/", example: "Visit the construction site." },
  "sketch": { meaning: "스케치하다; 스케치, 초안", pos: "v./n.", phonetic: "/sketʃ/", example: "Sketch an idea in your notebook." },
  "ski goggles": { meaning: "스키 고글", pos: "n.", phonetic: "/ˈskiː ˌɡɑːɡlz/", example: "Wear anti-fog ski goggles on bright snowy slopes." },
  "ski resort": { meaning: "스키 리조트, 스키장", pos: "n.", phonetic: "/ˈskiː rɪˈzɔːrt/", example: "Stay in a cozy wooden cabin at the alpine ski resort." },
  "skill": { meaning: "기술, 솜씨, 숙련", pos: "n.", phonetic: "/skɪl/", example: "Develop English communication skills." },
  "skillful": { meaning: "숙련된, 솜씨 좋은", pos: "a.", phonetic: "/ˈskɪlfl/", example: "A skillful English writer." },
  "skincare": { meaning: "피부 관리, 스킨케어", pos: "n.", phonetic: "/ˈskɪnker/", example: "Maintain a simple 3-step morning skincare routine." },
  "skinny latte": { meaning: "무지방 라테", pos: "n.", phonetic: "/ˌskɪni ˈlɑːteɪ/", example: "Order a tall hot skinny latte with skim milk." },
  "skirt": { meaning: "치마, 스커트", pos: "n.", phonetic: "/skɜːrt/", example: "Wear a neat school uniform skirt." },
  "sky": { meaning: "하늘", pos: "n.", phonetic: "/skaɪ/", example: "Clear blue sky on an autumn morning." },
  "skyline": { meaning: "지평선, 스카이라인", pos: "n.", phonetic: "/ˈskaɪlaɪn/", example: "The modern city skyline at night." },
  "sleep": { meaning: "잠자다; 잠, 수면", pos: "v./n.", phonetic: "/sliːp/", example: "Get eight hours of sound sleep." },
  "sleeping bag": { meaning: "침낭", pos: "n.", phonetic: "/ˈsliːpɪŋ bæɡ/", example: "Crawl into a warm down sleeping bag inside the tent." },
  "sleeping mask": { meaning: "수면 안대", pos: "n.", phonetic: "/ˈsliːpɪŋ mæsk/", example: "Block out cabin lights using a padded silk sleeping mask." },
  "sleepwear": { meaning: "잠옷류", pos: "n.", phonetic: "/ˈsliːpwer/", example: "Pack lightweight breathable cotton sleepwear for travel." },
  "slight": { meaning: "약간의, 경미한; 얕보다", pos: "a./v.", phonetic: "/slaɪt/", example: "A slight improvement in grades." },
  "slippers": { meaning: "실내화, 슬리퍼", pos: "n.", phonetic: "/ˈslɪpərz/", example: "Slip into disposable soft slippers provided in your hotel room." },
  "slope": { meaning: "경사지, 비탈; 기울어지다", pos: "n./v.", phonetic: "/sloʊp/", example: "Ski down the snowy slope." },
  "slow": { meaning: "느린; 천천히 가다", pos: "a./v.", phonetic: "/sloʊ/", example: "Turtles walk at a slow pace." },
  "small": { meaning: "작은, 소형의, 사소한", pos: "a.", phonetic: "/smɔːl/", example: "A small effort every day brings big success." },
  "small talk": { meaning: "가벼운 잡담, 스몰토크", pos: "n.", phonetic: "/ˈsmɔːl tɔːk/", example: "Make friendly small talk with the taxi driver about the weather." },
  "smart": { meaning: "똑똑한, 영리한, 말쑥한", pos: "a.", phonetic: "/smɑːrt/", example: "Smart study habits lead to top scores." },
  "smart charger": { meaning: "smart charger 기기", pos: "n.", phonetic: "/smart charger/", example: "Use the smart charger for convenience in daily life." },
  "smart device": { meaning: "smart device 기기", pos: "n.", phonetic: "/smart device/", example: "Use the smart device for convenience in daily life." },
  "smart display": { meaning: "smart display 기기", pos: "n.", phonetic: "/smart display/", example: "Use the smart display for convenience in daily life." },
  "smart earphone": { meaning: "smart earphone 기기", pos: "n.", phonetic: "/smart earphone/", example: "Use the smart earphone for convenience in daily life." },
  "smart gadget": { meaning: "smart gadget 기기", pos: "n.", phonetic: "/smart gadget/", example: "Use the smart gadget for convenience in daily life." },
  "smart headset": { meaning: "smart headset 기기", pos: "n.", phonetic: "/smart headset/", example: "Use the smart headset for convenience in daily life." },
  "smart keyboard": { meaning: "smart keyboard 기기", pos: "n.", phonetic: "/smart keyboard/", example: "Use the smart keyboard for convenience in daily life." },
  "smart monitor": { meaning: "smart monitor 기기", pos: "n.", phonetic: "/smart monitor/", example: "Use the smart monitor for convenience in daily life." },
  "smart mouse": { meaning: "smart mouse 기기", pos: "n.", phonetic: "/smart mouse/", example: "Use the smart mouse for convenience in daily life." },
  "smart pointer": { meaning: "smart pointer 기기", pos: "n.", phonetic: "/smart pointer/", example: "Use the smart pointer for convenience in daily life." },
  "smart scanner": { meaning: "smart scanner 기기", pos: "n.", phonetic: "/smart scanner/", example: "Use the smart scanner for convenience in daily life." },
  "smart sensor": { meaning: "smart sensor 기기", pos: "n.", phonetic: "/smart sensor/", example: "Use the smart sensor for convenience in daily life." },
  "smart socket": { meaning: "smart socket 기기", pos: "n.", phonetic: "/smart socket/", example: "Use the smart socket for convenience in daily life." },
  "smart speaker": { meaning: "smart speaker 기기", pos: "n.", phonetic: "/smart speaker/", example: "Use the smart speaker for convenience in daily life." },
  "smart tracker": { meaning: "smart tracker 기기", pos: "n.", phonetic: "/smart tracker/", example: "Use the smart tracker for convenience in daily life." },
  "smartphone charger": { meaning: "스마트폰 충전기", pos: "n.", phonetic: "/ˈsmɑːrtfoʊn ˈtʃɑːrdʒər/", example: "Plug your phone into the fast smartphone charger overnight." },
  "smell": { meaning: "냄새를 맡다, 냄새가 나다; 냄새", pos: "v./n.", phonetic: "/smel/", example: "Smell the fragrant spring flowers." },
  "smile": { meaning: "미소 짓다; 미소", pos: "v./n.", phonetic: "/smaɪl/", example: "A bright smile makes everyone happy." },
  "smoke": { meaning: "연기; 담배를 피우다", pos: "n./v.", phonetic: "/smoʊk/", example: "Smoke rising from the chimney." },
  "smoked beef": { meaning: "smoked beef 요리", pos: "n.", phonetic: "/smoked beef/", example: "Order delicious smoked beef at the restaurant." },
  "smoked bread": { meaning: "smoked bread 요리", pos: "n.", phonetic: "/smoked bread/", example: "Order delicious smoked bread at the restaurant." },
  "smoked burger": { meaning: "smoked burger 요리", pos: "n.", phonetic: "/smoked burger/", example: "Order delicious smoked burger at the restaurant." },
  "smoked chicken": { meaning: "smoked chicken 요리", pos: "n.", phonetic: "/smoked chicken/", example: "Order delicious smoked chicken at the restaurant." },
  "smoked crepe": { meaning: "smoked crepe 요리", pos: "n.", phonetic: "/smoked crepe/", example: "Order delicious smoked crepe at the restaurant." },
  "smoked curry": { meaning: "smoked curry 요리", pos: "n.", phonetic: "/smoked curry/", example: "Order delicious smoked curry at the restaurant." },
  "smoked noodle": { meaning: "smoked noodle 요리", pos: "n.", phonetic: "/smoked noodle/", example: "Order delicious smoked noodle at the restaurant." },
  "smoked pasta": { meaning: "smoked pasta 요리", pos: "n.", phonetic: "/smoked pasta/", example: "Order delicious smoked pasta at the restaurant." },
  "smoked pizza": { meaning: "smoked pizza 요리", pos: "n.", phonetic: "/smoked pizza/", example: "Order delicious smoked pizza at the restaurant." },
  "smoked pork": { meaning: "smoked pork 요리", pos: "n.", phonetic: "/smoked pork/", example: "Order delicious smoked pork at the restaurant." },
  "smoked rice": { meaning: "smoked rice 요리", pos: "n.", phonetic: "/smoked rice/", example: "Order delicious smoked rice at the restaurant." },
  "smoked salad": { meaning: "smoked salad 요리", pos: "n.", phonetic: "/smoked salad/", example: "Order delicious smoked salad at the restaurant." },
  "smoked salmon": { meaning: "훈제 연어", pos: "n.", phonetic: "/ˌsmoʊkt ˈsæmən/", example: "Layer savory smoked salmon and cream cheese onto a toasted bagel." },
  "smoked sandwich": { meaning: "smoked sandwich 요리", pos: "n.", phonetic: "/smoked sandwich/", example: "Order delicious smoked sandwich at the restaurant." },
  "smoked shrimp": { meaning: "smoked shrimp 요리", pos: "n.", phonetic: "/smoked shrimp/", example: "Order delicious smoked shrimp at the restaurant." },
  "smoked soup": { meaning: "smoked soup 요리", pos: "n.", phonetic: "/smoked soup/", example: "Order delicious smoked soup at the restaurant." },
  "smoked taco": { meaning: "smoked taco 요리", pos: "n.", phonetic: "/smoked taco/", example: "Order delicious smoked taco at the restaurant." },
  "smoked tofu": { meaning: "smoked tofu 요리", pos: "n.", phonetic: "/smoked tofu/", example: "Order delicious smoked tofu at the restaurant." },
  "smoked veggie": { meaning: "smoked veggie 요리", pos: "n.", phonetic: "/smoked veggie/", example: "Order delicious smoked veggie at the restaurant." },
  "smoked waffle": { meaning: "smoked waffle 요리", pos: "n.", phonetic: "/smoked waffle/", example: "Order delicious smoked waffle at the restaurant." },
  "smoothie bowl": { meaning: "스무디 볼 (토핑 얹은 스무디)", pos: "n.", phonetic: "/ˈsmuːði boʊl/", example: "Top an acai smoothie bowl with granola and fresh berries." },
  "snack bar": { meaning: "스낵바, 간이 매점", pos: "n.", phonetic: "/ˈsnæk bɑːr/", example: "Buy popcorn and iced soda at the cinema snack bar." },
  "snake": { meaning: "뱀", pos: "n.", phonetic: "/sneɪk/", example: "Snakes slither quietly on the ground." },
  "sneakers": { meaning: "운동화, 스니커즈", pos: "n.", phonetic: "/ˈsniːkərz/", example: "Wear comfortable white sneakers for full-day sightseeing." },
  "snorkeling": { meaning: "스노클링", pos: "n.", phonetic: "/ˈsnɔːrkəlɪŋ/", example: "Go snorkeling to see colorful coral and tropical fish." },
  "snow": { meaning: "눈; 눈이 내리다", pos: "n./v.", phonetic: "/snoʊ/", example: "White snow falls softly in winter." },
  "snow boots": { meaning: "방한 부츠, 스노우부츠", pos: "n.", phonetic: "/ˈsnoʊ buːts/", example: "Strap on waterproof fleece-lined snow boots." },
  "snowboard": { meaning: "스노보드", pos: "n.", phonetic: "/ˈsnoʊbɔːrd/", example: "Wax your snowboard before heading down the powder slope." },
  "soap": { meaning: "비누; 비누칠하다", pos: "n./v.", phonetic: "/soʊp/", example: "Wash your hands thoroughly with soap." },
  "soap dispenser": { meaning: "물비누 디스펜서, 비누 용기", pos: "n.", phonetic: "/ˈsoʊp dɪˌspensər/", example: "Press the automatic soap dispenser beside the sink." },
  "soccer": { meaning: "축구", pos: "n.", phonetic: "/ˈsɑːkər/", example: "Play soccer with friends after school." },
  "social media": { meaning: "소셜 미디어, SNS", pos: "n.", phonetic: "/ˌsoʊʃl ˈmiːdiə/", example: "Share stunning vacation sunset photos on social media." },
  "socialize": { meaning: "사귀다, 교제하다", pos: "v.", phonetic: "/ˈsoʊʃəlaɪz/", example: "Socialize politely with peers." },
  "sock": { meaning: "양말", pos: "n.", phonetic: "/sɑːk/", example: "Wear warm wool socks in winter." },
  "soda fountain": { meaning: "음료 디스펜서, 탄산음료 기계", pos: "n.", phonetic: "/ˈsoʊdə ˈfaʊntn/", example: "Refill your paper cup at the self-serve soda fountain." },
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
  "sour cream": { meaning: "사워크림", pos: "n.", phonetic: "/ˌsaʊər ˈkriːm/", example: "Top baked potatoes and spicy tacos with rich sour cream." },
  "source": { meaning: "원천, 출처, 근원, 자료", pos: "n.", phonetic: "/sɔːrs/", example: "Cite reliable academic sources." },
  "sourdough": { meaning: "사워도우, 천연발효 빵", pos: "n.", phonetic: "/ˈsaʊərdoʊ/", example: "Slice crusty sourdough bread for avocado toast." },
  "south": { meaning: "남쪽, 남부; 남쪽의", pos: "n./a.", phonetic: "/saʊθ/", example: "Birds fly south before cold winter." },
  "souvenir shop": { meaning: "기념품점", pos: "n.", phonetic: "/ˌsuːvəˈnɪr ʃɑːp/", example: "Browse handmade magnets and crafts in the souvenir shop." },
  "sovereign": { meaning: "주권의, 최고 권력의; 군주", pos: "a./n.", phonetic: "/ˈsɑːvrɪn/", example: "A sovereign independent nation." },
  "soy latte": { meaning: "두유 라테, 소이 라테", pos: "n.", phonetic: "/ˈsɔɪ ˈlɑːteɪ/", example: "Can I get an iced soy latte with sugar-free syrup?" },
  "soy milk": { meaning: "두유", pos: "n.", phonetic: "/ˈsɔɪ mɪlk/", example: "Pour organic unsweetened soy milk over morning cereal." },
  "soy sauce": { meaning: "간장", pos: "n.", phonetic: "/ˈsɔɪ sɔːs/", example: "Dip fresh salmon sushi lightly into Japanese soy sauce." },
  "spa resort": { meaning: "온천 휴양지, 스파 리조트", pos: "n.", phonetic: "/ˈspɑː rɪˌzɔːrt/", example: "Unwind with body treatments at a luxury mountain spa resort." },
  "spacious": { meaning: "넓은, 널찍한", pos: "a.", phonetic: "/ˈspeɪʃəs/", example: "A bright and spacious study hall." },
  "spaghetti": { meaning: "스파게티", pos: "n.", phonetic: "/spəˈɡeti/", example: "Twirl hot tomato basil spaghetti with a fork." },
  "spark": { meaning: "불꽃, 촉발하다; 촉발시키다", pos: "n./v.", phonetic: "/spɑːrk/", example: "Spark curious interest in science." },
  "sparkling water": { meaning: "탄산수", pos: "n.", phonetic: "/ˌspɑːrklɪŋ ˈwɔːtər/", example: "Serve cold sparkling water with a slice of fresh lime." },
  "speak": { meaning: "말하다, 이야기하다, 연설하다", pos: "v.", phonetic: "/spiːk/", example: "Practice speaking English aloud." },
  "species": { meaning: "종(생물학), 종류", pos: "n.", phonetic: "/ˈspiːʃiːz/", example: "Protect endangered biological species." },
  "specific": { meaning: "구체적인, 특정한", pos: "a.", phonetic: "/spəˈsɪfɪk/", example: "Give specific English examples." },
  "spectacular": { meaning: "장관을 이루는, 화려한", pos: "a.", phonetic: "/spekˈtækjələr/", example: "A spectacular 3,000 words milestone!" },
  "spectrum": { meaning: "스펙트럼, 범위", pos: "n.", phonetic: "/ˈspektrəm/", example: "A broad spectrum of English vocabulary." },
  "speculate": { meaning: "추측하다, 사색하다", pos: "v.", phonetic: "/ˈspekjuleɪt/", example: "Speculate on future technological advances." },
  "speech": { meaning: "말, 연설, 화법, 음성", pos: "n.", phonetic: "/spiːtʃ/", example: "Deliver an inspiring graduation speech." },
  "speedboat": { meaning: "고속보트, 스피드보트", pos: "n.", phonetic: "/ˈspiːdboʊt/", example: "Take an exciting 20-minute speedboat ride to the island." },
  "sphere": { meaning: "구체, 영역, 분야", pos: "n.", phonetic: "/sfɪr/", example: "The sphere of public education." },
  "spicy beef": { meaning: "spicy beef 요리", pos: "n.", phonetic: "/spicy beef/", example: "Order delicious spicy beef at the restaurant." },
  "spicy bread": { meaning: "spicy bread 요리", pos: "n.", phonetic: "/spicy bread/", example: "Order delicious spicy bread at the restaurant." },
  "spicy burger": { meaning: "spicy burger 요리", pos: "n.", phonetic: "/spicy burger/", example: "Order delicious spicy burger at the restaurant." },
  "spicy chicken": { meaning: "spicy chicken 요리", pos: "n.", phonetic: "/spicy chicken/", example: "Order delicious spicy chicken at the restaurant." },
  "spicy crepe": { meaning: "spicy crepe 요리", pos: "n.", phonetic: "/spicy crepe/", example: "Order delicious spicy crepe at the restaurant." },
  "spicy curry": { meaning: "spicy curry 요리", pos: "n.", phonetic: "/spicy curry/", example: "Order delicious spicy curry at the restaurant." },
  "spicy noodle": { meaning: "spicy noodle 요리", pos: "n.", phonetic: "/spicy noodle/", example: "Order delicious spicy noodle at the restaurant." },
  "spicy pasta": { meaning: "spicy pasta 요리", pos: "n.", phonetic: "/spicy pasta/", example: "Order delicious spicy pasta at the restaurant." },
  "spicy pizza": { meaning: "spicy pizza 요리", pos: "n.", phonetic: "/spicy pizza/", example: "Order delicious spicy pizza at the restaurant." },
  "spicy pork": { meaning: "spicy pork 요리", pos: "n.", phonetic: "/spicy pork/", example: "Order delicious spicy pork at the restaurant." },
  "spicy rice": { meaning: "spicy rice 요리", pos: "n.", phonetic: "/spicy rice/", example: "Order delicious spicy rice at the restaurant." },
  "spicy salad": { meaning: "spicy salad 요리", pos: "n.", phonetic: "/spicy salad/", example: "Order delicious spicy salad at the restaurant." },
  "spicy salmon": { meaning: "spicy salmon 요리", pos: "n.", phonetic: "/spicy salmon/", example: "Order delicious spicy salmon at the restaurant." },
  "spicy sandwich": { meaning: "spicy sandwich 요리", pos: "n.", phonetic: "/spicy sandwich/", example: "Order delicious spicy sandwich at the restaurant." },
  "spicy sauce": { meaning: "매운 소스", pos: "n.", phonetic: "/ˈspaɪsi sɔːs/", example: "Drizzle fiery spicy sauce over grilled chicken wings." },
  "spicy shrimp": { meaning: "spicy shrimp 요리", pos: "n.", phonetic: "/spicy shrimp/", example: "Order delicious spicy shrimp at the restaurant." },
  "spicy soup": { meaning: "spicy soup 요리", pos: "n.", phonetic: "/spicy soup/", example: "Order delicious spicy soup at the restaurant." },
  "spicy taco": { meaning: "spicy taco 요리", pos: "n.", phonetic: "/spicy taco/", example: "Order delicious spicy taco at the restaurant." },
  "spicy tofu": { meaning: "spicy tofu 요리", pos: "n.", phonetic: "/spicy tofu/", example: "Order delicious spicy tofu at the restaurant." },
  "spicy veggie": { meaning: "spicy veggie 요리", pos: "n.", phonetic: "/spicy veggie/", example: "Order delicious spicy veggie at the restaurant." },
  "spicy waffle": { meaning: "spicy waffle 요리", pos: "n.", phonetic: "/spicy waffle/", example: "Order delicious spicy waffle at the restaurant." },
  "spirit": { meaning: "정신, 영혼, 기백", pos: "n.", phonetic: "/ˈspɪrɪt/", example: "Maintain an indomitable fighting spirit." },
  "splendid": { meaning: "화려한, 훌륭한, 대단한", pos: "a.", phonetic: "/ˈsplendɪd/", example: "A splendid performance on the exam." },
  "spontaneous": { meaning: "자발적인, 즉흥적인", pos: "a.", phonetic: "/spɑːnˈteɪniəs/", example: "Spontaneous applause from classmates." },
  "spoon": { meaning: "숟가락, 스푼", pos: "n.", phonetic: "/spuːn/", example: "Eat soup with a silver spoon." },
  "sport": { meaning: "스포츠, 운동경기", pos: "n.", phonetic: "/spɔːrt/", example: "Swimming and soccer are popular sports." },
  "sports bar": { meaning: "스포츠 바 (경기 중계 펍)", pos: "n.", phonetic: "/ˈspɔːrts bɑːr/", example: "Watch the football final on big screens in the sports bar." },
  "spotlight": { meaning: "스포트라이트, 주목; 비추다", pos: "n./v.", phonetic: "/ˈspɑːtlaɪt/", example: "Shine the spotlight on student achievements." },
  "spring": { meaning: "봄, 샘, 용수철; 튀다", pos: "n./v.", phonetic: "/sprɪŋ/", example: "Flowers bloom beautifully in spring." },
  "spring basket": { meaning: "spring basket (일상·여행 표현)", pos: "n.", phonetic: "/spring basket/", example: "Enjoy the wonderful spring basket during your trip." },
  "spring booth": { meaning: "spring booth (일상·여행 표현)", pos: "n.", phonetic: "/spring booth/", example: "Enjoy the wonderful spring booth during your trip." },
  "spring breeze": { meaning: "spring breeze (일상·여행 표현)", pos: "n.", phonetic: "/spring breeze/", example: "Enjoy the wonderful spring breeze during your trip." },
  "spring buffet": { meaning: "spring buffet (일상·여행 표현)", pos: "n.", phonetic: "/spring buffet/", example: "Enjoy the wonderful spring buffet during your trip." },
  "spring cafe": { meaning: "spring cafe (일상·여행 표현)", pos: "n.", phonetic: "/spring cafe/", example: "Enjoy the wonderful spring cafe during your trip." },
  "spring card": { meaning: "spring card (일상·여행 표현)", pos: "n.", phonetic: "/spring card/", example: "Enjoy the wonderful spring card during your trip." },
  "spring corner": { meaning: "spring corner (일상·여행 표현)", pos: "n.", phonetic: "/spring corner/", example: "Enjoy the wonderful spring corner during your trip." },
  "spring counter": { meaning: "spring counter (일상·여행 표현)", pos: "n.", phonetic: "/spring counter/", example: "Enjoy the wonderful spring counter during your trip." },
  "spring deck": { meaning: "spring deck (일상·여행 표현)", pos: "n.", phonetic: "/spring deck/", example: "Enjoy the wonderful spring deck during your trip." },
  "spring express": { meaning: "spring express (일상·여행 표현)", pos: "n.", phonetic: "/spring express/", example: "Enjoy the wonderful spring express during your trip." },
  "spring fare": { meaning: "spring fare (일상·여행 표현)", pos: "n.", phonetic: "/spring fare/", example: "Enjoy the wonderful spring fare during your trip." },
  "spring guide": { meaning: "spring guide (일상·여행 표현)", pos: "n.", phonetic: "/spring guide/", example: "Enjoy the wonderful spring guide during your trip." },
  "spring kiosk": { meaning: "spring kiosk (일상·여행 표현)", pos: "n.", phonetic: "/spring kiosk/", example: "Enjoy the wonderful spring kiosk during your trip." },
  "spring line": { meaning: "spring line (일상·여행 표현)", pos: "n.", phonetic: "/spring line/", example: "Enjoy the wonderful spring line during your trip." },
  "spring lounge": { meaning: "spring lounge (일상·여행 표현)", pos: "n.", phonetic: "/spring lounge/", example: "Enjoy the wonderful spring lounge during your trip." },
  "spring market": { meaning: "spring market (일상·여행 표현)", pos: "n.", phonetic: "/spring market/", example: "Enjoy the wonderful spring market during your trip." },
  "spring pass": { meaning: "spring pass (일상·여행 표현)", pos: "n.", phonetic: "/spring pass/", example: "Enjoy the wonderful spring pass during your trip." },
  "spring platter": { meaning: "spring platter (일상·여행 표현)", pos: "n.", phonetic: "/spring platter/", example: "Enjoy the wonderful spring platter during your trip." },
  "spring roll": { meaning: "스프링롤, 월남쌈", pos: "n.", phonetic: "/ˈsprɪŋ roʊl/", example: "Wrap fresh shrimp and herbs into rice paper spring rolls." },
  "spring room": { meaning: "spring room (일상·여행 표현)", pos: "n.", phonetic: "/spring room/", example: "Enjoy the wonderful spring room during your trip." },
  "spring shuttle": { meaning: "spring shuttle (일상·여행 표현)", pos: "n.", phonetic: "/spring shuttle/", example: "Enjoy the wonderful spring shuttle during your trip." },
  "spring special": { meaning: "spring special (일상·여행 표현)", pos: "n.", phonetic: "/spring special/", example: "Enjoy the wonderful spring special during your trip." },
  "spring spot": { meaning: "spring spot (일상·여행 표현)", pos: "n.", phonetic: "/spring spot/", example: "Enjoy the wonderful spring spot during your trip." },
  "spring station": { meaning: "spring station (일상·여행 표현)", pos: "n.", phonetic: "/spring station/", example: "Enjoy the wonderful spring station during your trip." },
  "spring suite": { meaning: "spring suite (일상·여행 표현)", pos: "n.", phonetic: "/spring suite/", example: "Enjoy the wonderful spring suite during your trip." },
  "spring table": { meaning: "spring table (일상·여행 표현)", pos: "n.", phonetic: "/spring table/", example: "Enjoy the wonderful spring table during your trip." },
  "spring ticket": { meaning: "spring ticket (일상·여행 표현)", pos: "n.", phonetic: "/spring ticket/", example: "Enjoy the wonderful spring ticket during your trip." },
  "spring tour": { meaning: "spring tour (일상·여행 표현)", pos: "n.", phonetic: "/spring tour/", example: "Enjoy the wonderful spring tour during your trip." },
  "spring trail": { meaning: "spring trail (일상·여행 표현)", pos: "n.", phonetic: "/spring trail/", example: "Enjoy the wonderful spring trail during your trip." },
  "spring view": { meaning: "spring view (일상·여행 표현)", pos: "n.", phonetic: "/spring view/", example: "Enjoy the wonderful spring view during your trip." },
  "spring walk": { meaning: "spring walk (일상·여행 표현)", pos: "n.", phonetic: "/spring walk/", example: "Enjoy the wonderful spring walk during your trip." },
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
  "steamed beef": { meaning: "steamed beef 요리", pos: "n.", phonetic: "/steamed beef/", example: "Order delicious steamed beef at the restaurant." },
  "steamed bread": { meaning: "steamed bread 요리", pos: "n.", phonetic: "/steamed bread/", example: "Order delicious steamed bread at the restaurant." },
  "steamed burger": { meaning: "steamed burger 요리", pos: "n.", phonetic: "/steamed burger/", example: "Order delicious steamed burger at the restaurant." },
  "steamed chicken": { meaning: "steamed chicken 요리", pos: "n.", phonetic: "/steamed chicken/", example: "Order delicious steamed chicken at the restaurant." },
  "steamed crepe": { meaning: "steamed crepe 요리", pos: "n.", phonetic: "/steamed crepe/", example: "Order delicious steamed crepe at the restaurant." },
  "steamed curry": { meaning: "steamed curry 요리", pos: "n.", phonetic: "/steamed curry/", example: "Order delicious steamed curry at the restaurant." },
  "steamed noodle": { meaning: "steamed noodle 요리", pos: "n.", phonetic: "/steamed noodle/", example: "Order delicious steamed noodle at the restaurant." },
  "steamed pasta": { meaning: "steamed pasta 요리", pos: "n.", phonetic: "/steamed pasta/", example: "Order delicious steamed pasta at the restaurant." },
  "steamed pizza": { meaning: "steamed pizza 요리", pos: "n.", phonetic: "/steamed pizza/", example: "Order delicious steamed pizza at the restaurant." },
  "steamed pork": { meaning: "steamed pork 요리", pos: "n.", phonetic: "/steamed pork/", example: "Order delicious steamed pork at the restaurant." },
  "steamed rice": { meaning: "steamed rice 요리", pos: "n.", phonetic: "/steamed rice/", example: "Order delicious steamed rice at the restaurant." },
  "steamed salad": { meaning: "steamed salad 요리", pos: "n.", phonetic: "/steamed salad/", example: "Order delicious steamed salad at the restaurant." },
  "steamed salmon": { meaning: "steamed salmon 요리", pos: "n.", phonetic: "/steamed salmon/", example: "Order delicious steamed salmon at the restaurant." },
  "steamed sandwich": { meaning: "steamed sandwich 요리", pos: "n.", phonetic: "/steamed sandwich/", example: "Order delicious steamed sandwich at the restaurant." },
  "steamed shrimp": { meaning: "steamed shrimp 요리", pos: "n.", phonetic: "/steamed shrimp/", example: "Order delicious steamed shrimp at the restaurant." },
  "steamed soup": { meaning: "steamed soup 요리", pos: "n.", phonetic: "/steamed soup/", example: "Order delicious steamed soup at the restaurant." },
  "steamed taco": { meaning: "steamed taco 요리", pos: "n.", phonetic: "/steamed taco/", example: "Order delicious steamed taco at the restaurant." },
  "steamed tofu": { meaning: "steamed tofu 요리", pos: "n.", phonetic: "/steamed tofu/", example: "Order delicious steamed tofu at the restaurant." },
  "steamed veggie": { meaning: "steamed veggie 요리", pos: "n.", phonetic: "/steamed veggie/", example: "Order delicious steamed veggie at the restaurant." },
  "steamed waffle": { meaning: "steamed waffle 요리", pos: "n.", phonetic: "/steamed waffle/", example: "Order delicious steamed waffle at the restaurant." },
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
  "street basket": { meaning: "street basket (일상·여행 표현)", pos: "n.", phonetic: "/street basket/", example: "Enjoy the wonderful street basket during your trip." },
  "street booth": { meaning: "street booth (일상·여행 표현)", pos: "n.", phonetic: "/street booth/", example: "Enjoy the wonderful street booth during your trip." },
  "street breeze": { meaning: "street breeze (일상·여행 표현)", pos: "n.", phonetic: "/street breeze/", example: "Enjoy the wonderful street breeze during your trip." },
  "street buffet": { meaning: "street buffet (일상·여행 표현)", pos: "n.", phonetic: "/street buffet/", example: "Enjoy the wonderful street buffet during your trip." },
  "street cafe": { meaning: "street cafe (일상·여행 표현)", pos: "n.", phonetic: "/street cafe/", example: "Enjoy the wonderful street cafe during your trip." },
  "street card": { meaning: "street card (일상·여행 표현)", pos: "n.", phonetic: "/street card/", example: "Enjoy the wonderful street card during your trip." },
  "street corner": { meaning: "street corner (일상·여행 표현)", pos: "n.", phonetic: "/street corner/", example: "Enjoy the wonderful street corner during your trip." },
  "street counter": { meaning: "street counter (일상·여행 표현)", pos: "n.", phonetic: "/street counter/", example: "Enjoy the wonderful street counter during your trip." },
  "street deck": { meaning: "street deck (일상·여행 표현)", pos: "n.", phonetic: "/street deck/", example: "Enjoy the wonderful street deck during your trip." },
  "street express": { meaning: "street express (일상·여행 표현)", pos: "n.", phonetic: "/street express/", example: "Enjoy the wonderful street express during your trip." },
  "street fare": { meaning: "street fare (일상·여행 표현)", pos: "n.", phonetic: "/street fare/", example: "Enjoy the wonderful street fare during your trip." },
  "street food": { meaning: "길거리 음식, 스트리트 푸드", pos: "n.", phonetic: "/ˈstriːt fuːd/", example: "Taste famous local street food at the night market stalls." },
  "street guide": { meaning: "street guide (일상·여행 표현)", pos: "n.", phonetic: "/street guide/", example: "Enjoy the wonderful street guide during your trip." },
  "street kiosk": { meaning: "street kiosk (일상·여행 표현)", pos: "n.", phonetic: "/street kiosk/", example: "Enjoy the wonderful street kiosk during your trip." },
  "street line": { meaning: "street line (일상·여행 표현)", pos: "n.", phonetic: "/street line/", example: "Enjoy the wonderful street line during your trip." },
  "street lounge": { meaning: "street lounge (일상·여행 표현)", pos: "n.", phonetic: "/street lounge/", example: "Enjoy the wonderful street lounge during your trip." },
  "street market": { meaning: "노점 시장, 거리 시장", pos: "n.", phonetic: "/ˈstriːt ˈmɑːrkɪt/", example: "Bargain for clothes and fresh fruits in the street market." },
  "street pass": { meaning: "street pass (일상·여행 표현)", pos: "n.", phonetic: "/street pass/", example: "Enjoy the wonderful street pass during your trip." },
  "street platter": { meaning: "street platter (일상·여행 표현)", pos: "n.", phonetic: "/street platter/", example: "Enjoy the wonderful street platter during your trip." },
  "street room": { meaning: "street room (일상·여행 표현)", pos: "n.", phonetic: "/street room/", example: "Enjoy the wonderful street room during your trip." },
  "street shuttle": { meaning: "street shuttle (일상·여행 표현)", pos: "n.", phonetic: "/street shuttle/", example: "Enjoy the wonderful street shuttle during your trip." },
  "street special": { meaning: "street special (일상·여행 표현)", pos: "n.", phonetic: "/street special/", example: "Enjoy the wonderful street special during your trip." },
  "street spot": { meaning: "street spot (일상·여행 표현)", pos: "n.", phonetic: "/street spot/", example: "Enjoy the wonderful street spot during your trip." },
  "street station": { meaning: "street station (일상·여행 표현)", pos: "n.", phonetic: "/street station/", example: "Enjoy the wonderful street station during your trip." },
  "street suite": { meaning: "street suite (일상·여행 표현)", pos: "n.", phonetic: "/street suite/", example: "Enjoy the wonderful street suite during your trip." },
  "street table": { meaning: "street table (일상·여행 표현)", pos: "n.", phonetic: "/street table/", example: "Enjoy the wonderful street table during your trip." },
  "street ticket": { meaning: "street ticket (일상·여행 표현)", pos: "n.", phonetic: "/street ticket/", example: "Enjoy the wonderful street ticket during your trip." },
  "street tour": { meaning: "street tour (일상·여행 표현)", pos: "n.", phonetic: "/street tour/", example: "Enjoy the wonderful street tour during your trip." },
  "street trail": { meaning: "street trail (일상·여행 표현)", pos: "n.", phonetic: "/street trail/", example: "Enjoy the wonderful street trail during your trip." },
  "street view": { meaning: "street view (일상·여행 표현)", pos: "n.", phonetic: "/street view/", example: "Enjoy the wonderful street view during your trip." },
  "street walk": { meaning: "street walk (일상·여행 표현)", pos: "n.", phonetic: "/street walk/", example: "Enjoy the wonderful street walk during your trip." },
  "strength": { meaning: "힘, 강점, 내구력", pos: "n.", phonetic: "/streŋθ/", example: "Build on your intellectual strengths." },
  "strengthen": { meaning: "강화하다, 튼튼하게 하다", pos: "v.", phonetic: "/ˈstreŋkθn/", example: "Strengthen long-term memory." },
  "stress": { meaning: "스트레스, 압박; 강조하다", pos: "n./v.", phonetic: "/stres/", example: "Manage stress through exercise." },
  "stretching": { meaning: "스트레칭, 몸 풀기", pos: "n.", phonetic: "/ˈstretʃɪŋ/", example: "Do 10 minutes of light stretching after a long flight." },
  "strict": { meaning: "엄격한, 엄한, 철저한", pos: "a.", phonetic: "/strɪkt/", example: "Follow strict grammar rules." },
  "string": { meaning: "문자열, 줄, 끈; 묶다", pos: "n./v.", phonetic: "/strɪŋ/", example: "Convert the value to a string." },
  "strive": { meaning: "분투하다, 노력하다", pos: "v.", phonetic: "/straɪv/", example: "Strive for constant improvement." },
  "structure": { meaning: "구조, 체계; 구성하다", pos: "n./v.", phonetic: "/ˈstrʌktʃər/", example: "Analyze English sentence structure." },
  "struggle": { meaning: "투쟁하다, 노력하다; 분투", pos: "v./n.", phonetic: "/ˈstrʌɡl/", example: "Struggle through difficulty to reach triumph." },
  "student": { meaning: "학생", pos: "n.", phonetic: "/ˈstuːdnt/", example: "Every student can become an English master." },
  "studio apartment": { meaning: "원룸 아파트, 스튜디오", pos: "n.", phonetic: "/ˈstuːdioʊ əˌpɑːrtmənt/", example: "Rent a fully furnished cozy downtown studio apartment." },
  "study": { meaning: "학습, 연구, 서재; 공부하다", pos: "n./v.", phonetic: "/ˈstʌdi/", example: "Consistent daily study brings mastery." },
  "sublime": { meaning: "숭고한, 절묘한", pos: "a.", phonetic: "/səˈblaɪm/", example: "Sublime classical orchestra harmony." },
  "submit": { meaning: "제출하다, 굴복하다", pos: "v.", phonetic: "/səbˈmɪt/", example: "Submit homework assignments on time." },
  "subsequent": { meaning: "차후의, 뒤이은", pos: "a.", phonetic: "/ˈsʌbsɪkwənt/", example: "Subsequent chapters explain grammar." },
  "substance": { meaning: "물질, 실체, 본질", pos: "n.", phonetic: "/ˈsʌbstəns/", example: "Water is a vital natural substance." },
  "substitute": { meaning: "대체하다; 대용품, 대체물", pos: "v./n.", phonetic: "/ˈsʌbstɪtuːt/", example: "Substitute honey for sugar." },
  "subtle": { meaning: "미묘한, 섬세한, 감지하기 힘든", pos: "a.", phonetic: "/ˈsʌtl/", example: "Notice subtle nuances of vocabulary." },
  "subway basket": { meaning: "subway basket (일상·여행 표현)", pos: "n.", phonetic: "/subway basket/", example: "Enjoy the wonderful subway basket during your trip." },
  "subway booth": { meaning: "subway booth (일상·여행 표현)", pos: "n.", phonetic: "/subway booth/", example: "Enjoy the wonderful subway booth during your trip." },
  "subway breeze": { meaning: "subway breeze (일상·여행 표현)", pos: "n.", phonetic: "/subway breeze/", example: "Enjoy the wonderful subway breeze during your trip." },
  "subway buffet": { meaning: "subway buffet (일상·여행 표현)", pos: "n.", phonetic: "/subway buffet/", example: "Enjoy the wonderful subway buffet during your trip." },
  "subway cafe": { meaning: "subway cafe (일상·여행 표현)", pos: "n.", phonetic: "/subway cafe/", example: "Enjoy the wonderful subway cafe during your trip." },
  "subway card": { meaning: "subway card (일상·여행 표현)", pos: "n.", phonetic: "/subway card/", example: "Enjoy the wonderful subway card during your trip." },
  "subway corner": { meaning: "subway corner (일상·여행 표현)", pos: "n.", phonetic: "/subway corner/", example: "Enjoy the wonderful subway corner during your trip." },
  "subway counter": { meaning: "subway counter (일상·여행 표현)", pos: "n.", phonetic: "/subway counter/", example: "Enjoy the wonderful subway counter during your trip." },
  "subway deck": { meaning: "subway deck (일상·여행 표현)", pos: "n.", phonetic: "/subway deck/", example: "Enjoy the wonderful subway deck during your trip." },
  "subway express": { meaning: "subway express (일상·여행 표현)", pos: "n.", phonetic: "/subway express/", example: "Enjoy the wonderful subway express during your trip." },
  "subway fare": { meaning: "subway fare (일상·여행 표현)", pos: "n.", phonetic: "/subway fare/", example: "Enjoy the wonderful subway fare during your trip." },
  "subway guide": { meaning: "subway guide (일상·여행 표현)", pos: "n.", phonetic: "/subway guide/", example: "Enjoy the wonderful subway guide during your trip." },
  "subway kiosk": { meaning: "subway kiosk (일상·여행 표현)", pos: "n.", phonetic: "/subway kiosk/", example: "Enjoy the wonderful subway kiosk during your trip." },
  "subway line": { meaning: "지하철 노선", pos: "n.", phonetic: "/subway line/", example: "Enjoy the wonderful subway line during your trip." },
  "subway lounge": { meaning: "subway lounge (일상·여행 표현)", pos: "n.", phonetic: "/subway lounge/", example: "Enjoy the wonderful subway lounge during your trip." },
  "subway map": { meaning: "지하철 노선도", pos: "n.", phonetic: "/ˈsʌbweɪ mæp/", example: "Check subway transfer routes on the subway map." },
  "subway market": { meaning: "subway market (일상·여행 표현)", pos: "n.", phonetic: "/subway market/", example: "Enjoy the wonderful subway market during your trip." },
  "subway pass": { meaning: "subway pass (일상·여행 표현)", pos: "n.", phonetic: "/subway pass/", example: "Enjoy the wonderful subway pass during your trip." },
  "subway platter": { meaning: "subway platter (일상·여행 표현)", pos: "n.", phonetic: "/subway platter/", example: "Enjoy the wonderful subway platter during your trip." },
  "subway room": { meaning: "subway room (일상·여행 표현)", pos: "n.", phonetic: "/subway room/", example: "Enjoy the wonderful subway room during your trip." },
  "subway shuttle": { meaning: "subway shuttle (일상·여행 표현)", pos: "n.", phonetic: "/subway shuttle/", example: "Enjoy the wonderful subway shuttle during your trip." },
  "subway special": { meaning: "subway special (일상·여행 표현)", pos: "n.", phonetic: "/subway special/", example: "Enjoy the wonderful subway special during your trip." },
  "subway spot": { meaning: "subway spot (일상·여행 표현)", pos: "n.", phonetic: "/subway spot/", example: "Enjoy the wonderful subway spot during your trip." },
  "subway station": { meaning: "지하철역", pos: "n.", phonetic: "/ˈsʌbweɪ ˈsteɪʃn/", example: "Meet right outside exit 4 of the subway station." },
  "subway suite": { meaning: "subway suite (일상·여행 표현)", pos: "n.", phonetic: "/subway suite/", example: "Enjoy the wonderful subway suite during your trip." },
  "subway table": { meaning: "subway table (일상·여행 표현)", pos: "n.", phonetic: "/subway table/", example: "Enjoy the wonderful subway table during your trip." },
  "subway ticket": { meaning: "subway ticket (일상·여행 표현)", pos: "n.", phonetic: "/subway ticket/", example: "Enjoy the wonderful subway ticket during your trip." },
  "subway tour": { meaning: "subway tour (일상·여행 표현)", pos: "n.", phonetic: "/subway tour/", example: "Enjoy the wonderful subway tour during your trip." },
  "subway trail": { meaning: "subway trail (일상·여행 표현)", pos: "n.", phonetic: "/subway trail/", example: "Enjoy the wonderful subway trail during your trip." },
  "subway view": { meaning: "subway view (일상·여행 표현)", pos: "n.", phonetic: "/subway view/", example: "Enjoy the wonderful subway view during your trip." },
  "subway walk": { meaning: "subway walk (일상·여행 표현)", pos: "n.", phonetic: "/subway walk/", example: "Enjoy the wonderful subway walk during your trip." },
  "succeed": { meaning: "성공하다, 계승하다", pos: "v.", phonetic: "/səkˈsiːd/", example: "You will succeed if you persevere." },
  "sufficient": { meaning: "충분한", pos: "a.", phonetic: "/səˈfɪʃnt/", example: "Allow sufficient time for preparation." },
  "sugar": { meaning: "설탕, 당분", pos: "n.", phonetic: "/ˈʃʊɡər/", example: "Drink tea with less sugar." },
  "suggest": { meaning: "제안하다, 암시하다", pos: "v.", phonetic: "/səɡˈdʒest/", example: "Suggest an efficient study schedule." },
  "suitcase": { meaning: "여행 가방, 여행용 캐리어", pos: "n.", phonetic: "/ˈsuːtkeɪs/", example: "Pack your winter clothes inside a hard-shell rolling suitcase." },
  "summarize": { meaning: "요약하다, 개괄하다", pos: "v.", phonetic: "/ˈsʌməraɪz/", example: "Summarize reading articles in five sentences." },
  "summary": { meaning: "요약, 개요; 요약한", pos: "n./a.", phonetic: "/ˈsʌməri/", example: "Write a one-paragraph summary." },
  "summer": { meaning: "여름", pos: "n.", phonetic: "/ˈsʌmər/", example: "Go swimming in hot summer." },
  "summer basket": { meaning: "summer basket (일상·여행 표현)", pos: "n.", phonetic: "/summer basket/", example: "Enjoy the wonderful summer basket during your trip." },
  "summer booth": { meaning: "summer booth (일상·여행 표현)", pos: "n.", phonetic: "/summer booth/", example: "Enjoy the wonderful summer booth during your trip." },
  "summer breeze": { meaning: "summer breeze (일상·여행 표현)", pos: "n.", phonetic: "/summer breeze/", example: "Enjoy the wonderful summer breeze during your trip." },
  "summer buffet": { meaning: "summer buffet (일상·여행 표현)", pos: "n.", phonetic: "/summer buffet/", example: "Enjoy the wonderful summer buffet during your trip." },
  "summer cafe": { meaning: "summer cafe (일상·여행 표현)", pos: "n.", phonetic: "/summer cafe/", example: "Enjoy the wonderful summer cafe during your trip." },
  "summer card": { meaning: "summer card (일상·여행 표현)", pos: "n.", phonetic: "/summer card/", example: "Enjoy the wonderful summer card during your trip." },
  "summer corner": { meaning: "summer corner (일상·여행 표현)", pos: "n.", phonetic: "/summer corner/", example: "Enjoy the wonderful summer corner during your trip." },
  "summer counter": { meaning: "summer counter (일상·여행 표현)", pos: "n.", phonetic: "/summer counter/", example: "Enjoy the wonderful summer counter during your trip." },
  "summer deck": { meaning: "summer deck (일상·여행 표현)", pos: "n.", phonetic: "/summer deck/", example: "Enjoy the wonderful summer deck during your trip." },
  "summer express": { meaning: "summer express (일상·여행 표현)", pos: "n.", phonetic: "/summer express/", example: "Enjoy the wonderful summer express during your trip." },
  "summer fare": { meaning: "summer fare (일상·여행 표현)", pos: "n.", phonetic: "/summer fare/", example: "Enjoy the wonderful summer fare during your trip." },
  "summer guide": { meaning: "summer guide (일상·여행 표현)", pos: "n.", phonetic: "/summer guide/", example: "Enjoy the wonderful summer guide during your trip." },
  "summer kiosk": { meaning: "summer kiosk (일상·여행 표현)", pos: "n.", phonetic: "/summer kiosk/", example: "Enjoy the wonderful summer kiosk during your trip." },
  "summer line": { meaning: "summer line (일상·여행 표현)", pos: "n.", phonetic: "/summer line/", example: "Enjoy the wonderful summer line during your trip." },
  "summer lounge": { meaning: "summer lounge (일상·여행 표현)", pos: "n.", phonetic: "/summer lounge/", example: "Enjoy the wonderful summer lounge during your trip." },
  "summer market": { meaning: "summer market (일상·여행 표현)", pos: "n.", phonetic: "/summer market/", example: "Enjoy the wonderful summer market during your trip." },
  "summer pass": { meaning: "summer pass (일상·여행 표현)", pos: "n.", phonetic: "/summer pass/", example: "Enjoy the wonderful summer pass during your trip." },
  "summer platter": { meaning: "summer platter (일상·여행 표현)", pos: "n.", phonetic: "/summer platter/", example: "Enjoy the wonderful summer platter during your trip." },
  "summer room": { meaning: "summer room (일상·여행 표현)", pos: "n.", phonetic: "/summer room/", example: "Enjoy the wonderful summer room during your trip." },
  "summer shuttle": { meaning: "summer shuttle (일상·여행 표현)", pos: "n.", phonetic: "/summer shuttle/", example: "Enjoy the wonderful summer shuttle during your trip." },
  "summer special": { meaning: "summer special (일상·여행 표현)", pos: "n.", phonetic: "/summer special/", example: "Enjoy the wonderful summer special during your trip." },
  "summer spot": { meaning: "summer spot (일상·여행 표현)", pos: "n.", phonetic: "/summer spot/", example: "Enjoy the wonderful summer spot during your trip." },
  "summer station": { meaning: "summer station (일상·여행 표현)", pos: "n.", phonetic: "/summer station/", example: "Enjoy the wonderful summer station during your trip." },
  "summer suite": { meaning: "summer suite (일상·여행 표현)", pos: "n.", phonetic: "/summer suite/", example: "Enjoy the wonderful summer suite during your trip." },
  "summer table": { meaning: "summer table (일상·여행 표현)", pos: "n.", phonetic: "/summer table/", example: "Enjoy the wonderful summer table during your trip." },
  "summer ticket": { meaning: "summer ticket (일상·여행 표현)", pos: "n.", phonetic: "/summer ticket/", example: "Enjoy the wonderful summer ticket during your trip." },
  "summer tour": { meaning: "summer tour (일상·여행 표현)", pos: "n.", phonetic: "/summer tour/", example: "Enjoy the wonderful summer tour during your trip." },
  "summer trail": { meaning: "summer trail (일상·여행 표현)", pos: "n.", phonetic: "/summer trail/", example: "Enjoy the wonderful summer trail during your trip." },
  "summer view": { meaning: "summer view (일상·여행 표현)", pos: "n.", phonetic: "/summer view/", example: "Enjoy the wonderful summer view during your trip." },
  "summer walk": { meaning: "summer walk (일상·여행 표현)", pos: "n.", phonetic: "/summer walk/", example: "Enjoy the wonderful summer walk during your trip." },
  "summit": { meaning: "정상, 꼭대기, 정기 회담", pos: "n.", phonetic: "/ˈsʌmɪt/", example: "Reach the 3,000 vocabulary summit!" },
  "sun": { meaning: "태양, 해, 햇볕", pos: "n.", phonetic: "/sʌn/", example: "The morning sun shines brightly." },
  "sun lounger": { meaning: "선베드, 일광욕 의자", pos: "n.", phonetic: "/ˈsʌn ˌlaʊndʒər/", example: "Relax on a cushioned poolside sun lounger." },
  "sunblock": { meaning: "선블록, 자외선 차단제", pos: "n.", phonetic: "/ˈsʌnblɑːk/", example: "Apply high-SPF sunblock every two hours on the beach." },
  "sunglasses": { meaning: "선글라스", pos: "n.", phonetic: "/ˈsʌnɡlæsɪz/", example: "Wear polarized sunglasses to protect eyes from bright sun." },
  "sunscreen": { meaning: "선크림, 자외선 차단제", pos: "n.", phonetic: "/ˈsʌnskriːn/", example: "Do not forget to put on waterproof sunscreen before swimming." },
  "suntan lotion": { meaning: "태닝 로션, 선탠 로션", pos: "n.", phonetic: "/ˈsʌntæn ˈloʊʃn/", example: "Rub coconut-scented suntan lotion over shoulders." },
  "superior": { meaning: "우수한, 상급의; 윗사람", pos: "a./n.", phonetic: "/suːˈpɪriər/", example: "Superior memorization techniques." },
  "supermarket": { meaning: "대형 슈퍼마켓", pos: "n.", phonetic: "/ˈsuːpərmɑːrkɪt/", example: "Buy groceries and snacks at the central supermarket." },
  "supervise": { meaning: "감독하다, 지도하다", pos: "v.", phonetic: "/ˈsuːpərvaɪz/", example: "Supervise laboratory experiments safely." },
  "supper": { meaning: "저녁 식사", pos: "n.", phonetic: "/ˈsʌpər/", example: "Eat a light supper before sleeping." },
  "supplement": { meaning: "보충하다; 보충물, 부록", pos: "v./n.", phonetic: "/ˈsʌplɪmənt/", example: "Supplement lessons with online tests." },
  "supply": { meaning: "공급하다; 공급, 비품", pos: "v./n.", phonetic: "/səˈplaɪ/", example: "Supply fresh learning materials." },
  "support": { meaning: "지원하다, 지지하다; 지원", pos: "v./n.", phonetic: "/səˈpɔːrt/", example: "Support classmates with kind words." },
  "suppress": { meaning: "억누르다, 진압하다, 은폐하다", pos: "v.", phonetic: "/səˈpres/", example: "Suppress distracting impulses." },
  "supreme": { meaning: "최고의, 궁극의", pos: "a.", phonetic: "/suːˈpriːm/", example: "Achieve supreme mastery in English." },
  "surface": { meaning: "표면, 외관; 드러나다", pos: "n./v.", phonetic: "/ˈsɜːrfɪs/", example: "Skim the surface of the text first." },
  "surfboard": { meaning: "서프보드, 파도타기 판", pos: "n.", phonetic: "/ˈsɜːrfbɔːrd/", example: "Rent a foam surfboard for beginner surf lessons." },
  "surfing": { meaning: "서핑, 파도타기", pos: "n.", phonetic: "/ˈsɜːrfɪŋ/", example: "Catch ocean waves while surfing at sunset." },
  "surgeon": { meaning: "외과의사", pos: "n.", phonetic: "/ˈsɜːrdʒən/", example: "The skillful surgeon performed operations." },
  "surgery": { meaning: "수술, 외과", pos: "n.", phonetic: "/ˈsɜːrdʒəri/", example: "The surgical procedure succeeded." },
  "surpass": { meaning: "능가하다, 뛰어넘다", pos: "v.", phonetic: "/sərˈpæs/", example: "Surpass your previous test records." },
  "surplus": { meaning: "잉여, 흑자; 남는", pos: "n./a.", phonetic: "/ˈsɜːrpləs/", example: "A national trade budget surplus." },
  "surrender": { meaning: "항복하다, 양도하다; 굴복", pos: "v./n.", phonetic: "/səˈrendər/", example: "Never surrender to academic despair." },
  "surround": { meaning: "둘러싸다, 에워싸다", pos: "v.", phonetic: "/səˈraʊnd/", example: "Surround yourself with inspiring books." },
  "survey": { meaning: "조사하다, 측량하다; 설문조사", pos: "v./n.", phonetic: "/ˈsɜːrveɪ/", example: "Conduct a student opinion survey." },
  "survive": { meaning: "살아남다, 생존하다", pos: "v.", phonetic: "/sərˈvaɪv/", example: "Survive and thrive in challenges." },
  "sushi": { meaning: "초밥, 스시", pos: "n.", phonetic: "/ˈsuːʃi/", example: "Order fresh tuna, salmon, and eel nigiri sushi." },
  "suspect": { meaning: "의심하다; 용의자", pos: "v./n.", phonetic: "/səˈspekt/", example: "Never suspect your own potential." },
  "suspend": { meaning: "중단하다, 정학시키다, 매달다", pos: "v.", phonetic: "/səˈspend/", example: "Classes were suspended during storms." },
  "sustain": { meaning: "유지하다, 지탱하다", pos: "v.", phonetic: "/səˈsteɪn/", example: "Sustain daily study motivation." },
  "sustainable": { meaning: "지속 가능한, 친환경적인", pos: "a.", phonetic: "/səˈsteɪnəbl/", example: "Sustainable green environmental habits." },
  "sweet": { meaning: "달콤한, 달콤한 것", pos: "a./n.", phonetic: "/swiːt/", example: "Ripe strawberries taste sweet." },
  "sweet beef": { meaning: "sweet beef 요리", pos: "n.", phonetic: "/sweet beef/", example: "Order delicious sweet beef at the restaurant." },
  "sweet bread": { meaning: "sweet bread 요리", pos: "n.", phonetic: "/sweet bread/", example: "Order delicious sweet bread at the restaurant." },
  "sweet burger": { meaning: "sweet burger 요리", pos: "n.", phonetic: "/sweet burger/", example: "Order delicious sweet burger at the restaurant." },
  "sweet chicken": { meaning: "sweet chicken 요리", pos: "n.", phonetic: "/sweet chicken/", example: "Order delicious sweet chicken at the restaurant." },
  "sweet crepe": { meaning: "sweet crepe 요리", pos: "n.", phonetic: "/sweet crepe/", example: "Order delicious sweet crepe at the restaurant." },
  "sweet curry": { meaning: "sweet curry 요리", pos: "n.", phonetic: "/sweet curry/", example: "Order delicious sweet curry at the restaurant." },
  "sweet noodle": { meaning: "sweet noodle 요리", pos: "n.", phonetic: "/sweet noodle/", example: "Order delicious sweet noodle at the restaurant." },
  "sweet pasta": { meaning: "sweet pasta 요리", pos: "n.", phonetic: "/sweet pasta/", example: "Order delicious sweet pasta at the restaurant." },
  "sweet pizza": { meaning: "sweet pizza 요리", pos: "n.", phonetic: "/sweet pizza/", example: "Order delicious sweet pizza at the restaurant." },
  "sweet pork": { meaning: "sweet pork 요리", pos: "n.", phonetic: "/sweet pork/", example: "Order delicious sweet pork at the restaurant." },
  "sweet rice": { meaning: "sweet rice 요리", pos: "n.", phonetic: "/sweet rice/", example: "Order delicious sweet rice at the restaurant." },
  "sweet salad": { meaning: "sweet salad 요리", pos: "n.", phonetic: "/sweet salad/", example: "Order delicious sweet salad at the restaurant." },
  "sweet salmon": { meaning: "sweet salmon 요리", pos: "n.", phonetic: "/sweet salmon/", example: "Order delicious sweet salmon at the restaurant." },
  "sweet sandwich": { meaning: "sweet sandwich 요리", pos: "n.", phonetic: "/sweet sandwich/", example: "Order delicious sweet sandwich at the restaurant." },
  "sweet shrimp": { meaning: "sweet shrimp 요리", pos: "n.", phonetic: "/sweet shrimp/", example: "Order delicious sweet shrimp at the restaurant." },
  "sweet soup": { meaning: "sweet soup 요리", pos: "n.", phonetic: "/sweet soup/", example: "Order delicious sweet soup at the restaurant." },
  "sweet taco": { meaning: "sweet taco 요리", pos: "n.", phonetic: "/sweet taco/", example: "Order delicious sweet taco at the restaurant." },
  "sweet tofu": { meaning: "sweet tofu 요리", pos: "n.", phonetic: "/sweet tofu/", example: "Order delicious sweet tofu at the restaurant." },
  "sweet veggie": { meaning: "sweet veggie 요리", pos: "n.", phonetic: "/sweet veggie/", example: "Order delicious sweet veggie at the restaurant." },
  "sweet waffle": { meaning: "sweet waffle 요리", pos: "n.", phonetic: "/sweet waffle/", example: "Order delicious sweet waffle at the restaurant." },
  "swim": { meaning: "수영하다, 헤엄치다; 수영", pos: "v./n.", phonetic: "/swɪm/", example: "Swim across the pool." },
  "swimming pool": { meaning: "수영장", pos: "n.", phonetic: "/ˈswɪmɪŋ puːl/", example: "Take a refreshing morning dip in the hotel infinity swimming pool." },
  "swimsuit": { meaning: "수영복", pos: "n.", phonetic: "/ˈswɪmsuːt/", example: "Pack your favorite one-piece swimsuit for the beach." },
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
  "tablecloth": { meaning: "식탁보, 테이블보", pos: "n.", phonetic: "/ˈteɪblklɔːθ/", example: "Lay a clean red checkered tablecloth on the picnic table." },
  "taco": { meaning: "타코 (멕시코식 쌈 요리)", pos: "n.", phonetic: "/ˈtɑːkoʊ/", example: "Fill crispy corn taco shells with seasoned beef, salsa, and cheese." },
  "tactic": { meaning: "전술, 전략, 방책", pos: "n.", phonetic: "/ˈtæktɪk/", example: "Use smart test-taking tactics." },
  "tactical": { meaning: "전술적인, 전략적인", pos: "a.", phonetic: "/ˈtæktɪkl/", example: "Tactical quiz answering strategies." },
  "takeout": { meaning: "포장 음식, 테이크아웃", pos: "n./a.", phonetic: "/ˈteɪkaʊt/", example: "Order Chinese takeout noodles on busy Friday nights." },
  "talent": { meaning: "재능, 장기", pos: "n.", phonetic: "/ˈtælənt/", example: "Cultivate your language talent." },
  "tall": { meaning: "키가 큰, 높은", pos: "a.", phonetic: "/tɔːl/", example: "Tall pine trees in the forest." },
  "tangible": { meaning: "만질 수 있는, 실체적인", pos: "a.", phonetic: "/ˈtændʒəbl/", example: "Achieve tangible reading improvement." },
  "tangy beef": { meaning: "tangy beef 요리", pos: "n.", phonetic: "/tangy beef/", example: "Order delicious tangy beef at the restaurant." },
  "tangy bread": { meaning: "tangy bread 요리", pos: "n.", phonetic: "/tangy bread/", example: "Order delicious tangy bread at the restaurant." },
  "tangy burger": { meaning: "tangy burger 요리", pos: "n.", phonetic: "/tangy burger/", example: "Order delicious tangy burger at the restaurant." },
  "tangy chicken": { meaning: "tangy chicken 요리", pos: "n.", phonetic: "/tangy chicken/", example: "Order delicious tangy chicken at the restaurant." },
  "tangy crepe": { meaning: "tangy crepe 요리", pos: "n.", phonetic: "/tangy crepe/", example: "Order delicious tangy crepe at the restaurant." },
  "tangy curry": { meaning: "tangy curry 요리", pos: "n.", phonetic: "/tangy curry/", example: "Order delicious tangy curry at the restaurant." },
  "tangy noodle": { meaning: "tangy noodle 요리", pos: "n.", phonetic: "/tangy noodle/", example: "Order delicious tangy noodle at the restaurant." },
  "tangy pasta": { meaning: "tangy pasta 요리", pos: "n.", phonetic: "/tangy pasta/", example: "Order delicious tangy pasta at the restaurant." },
  "tangy pizza": { meaning: "tangy pizza 요리", pos: "n.", phonetic: "/tangy pizza/", example: "Order delicious tangy pizza at the restaurant." },
  "tangy pork": { meaning: "tangy pork 요리", pos: "n.", phonetic: "/tangy pork/", example: "Order delicious tangy pork at the restaurant." },
  "tangy rice": { meaning: "tangy rice 요리", pos: "n.", phonetic: "/tangy rice/", example: "Order delicious tangy rice at the restaurant." },
  "tangy salad": { meaning: "tangy salad 요리", pos: "n.", phonetic: "/tangy salad/", example: "Order delicious tangy salad at the restaurant." },
  "tangy salmon": { meaning: "tangy salmon 요리", pos: "n.", phonetic: "/tangy salmon/", example: "Order delicious tangy salmon at the restaurant." },
  "tangy sandwich": { meaning: "tangy sandwich 요리", pos: "n.", phonetic: "/tangy sandwich/", example: "Order delicious tangy sandwich at the restaurant." },
  "tangy shrimp": { meaning: "tangy shrimp 요리", pos: "n.", phonetic: "/tangy shrimp/", example: "Order delicious tangy shrimp at the restaurant." },
  "tangy soup": { meaning: "tangy soup 요리", pos: "n.", phonetic: "/tangy soup/", example: "Order delicious tangy soup at the restaurant." },
  "tangy taco": { meaning: "tangy taco 요리", pos: "n.", phonetic: "/tangy taco/", example: "Order delicious tangy taco at the restaurant." },
  "tangy tofu": { meaning: "tangy tofu 요리", pos: "n.", phonetic: "/tangy tofu/", example: "Order delicious tangy tofu at the restaurant." },
  "tangy veggie": { meaning: "tangy veggie 요리", pos: "n.", phonetic: "/tangy veggie/", example: "Order delicious tangy veggie at the restaurant." },
  "tangy waffle": { meaning: "tangy waffle 요리", pos: "n.", phonetic: "/tangy waffle/", example: "Order delicious tangy waffle at the restaurant." },
  "target": { meaning: "목표, 표적; 목표로 삼다", pos: "n./v.", phonetic: "/ˈtɑːrɡɪt/", example: "Hit the 3,000 words target!" },
  "tariff": { meaning: "관세, 요금표", pos: "n.", phonetic: "/ˈtærɪf/", example: "Lower international trade tariffs." },
  "tartar sauce": { meaning: "타르타르 소스", pos: "n.", phonetic: "/ˈtɑːrtər sɔːs/", example: "Dip crispy fried fish fillets into creamy tartar sauce." },
  "taste": { meaning: "맛보다; 맛, 취향", pos: "v./n.", phonetic: "/teɪst/", example: "This homemade soup tastes delicious." },
  "tax refund": { meaning: "세금 환급, 택스 리펀", pos: "n.", phonetic: "/ˈtæks ˈriːfʌnd/", example: "Claim your tourist tax refund at the airport customs desk." },
  "tax-free": { meaning: "면세의", pos: "a.", phonetic: "/ˌtæks ˈfriː/", example: "Show your passport to purchase items tax-free." },
  "taxi stand": { meaning: "택시 승차장", pos: "n.", phonetic: "/ˈtæksi stænd/", example: "Wait in line for a cab at the airport taxi stand." },
  "tea": { meaning: "차, 홍차, 녹차", pos: "n.", phonetic: "/tiː/", example: "Drink a cup of warm chamomile tea." },
  "tea bag": { meaning: "티백, 차 거름망 주머니", pos: "n.", phonetic: "/ˈtiː bæɡ/", example: "Steep an English Breakfast tea bag in boiling water." },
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
  "terrace": { meaning: "테라스, 베란다", pos: "n.", phonetic: "/ˈterəs/", example: "Enjoy morning espresso out on the sunny garden terrace." },
  "terrain": { meaning: "지형, 지역", pos: "n.", phonetic: "/təˈreɪn/", example: "Hike over rugged mountain terrain." },
  "territory": { meaning: "영토, 영역, 구역", pos: "n.", phonetic: "/ˈterətɔːri/", example: "Explore new academic territories." },
  "test": { meaning: "시험, 검사, 테스트; 시험하다", pos: "n./v.", phonetic: "/test/", example: "Take a practice test before the exam." },
  "testimony": { meaning: "증언, 증거", pos: "n.", phonetic: "/ˈtestɪmoʊni/", example: "A clear testimony of student effort." },
  "text": { meaning: "본문, 글, 텍스트, 교재", pos: "n.", phonetic: "/tekst/", example: "Read the English text carefully." },
  "textbook": { meaning: "교과서, 교재; 모범적인", pos: "n./a.", phonetic: "/ˈtekstbʊk/", example: "Study from accredited English textbooks." },
  "thank": { meaning: "감사하다; (복수) 감사", pos: "v./n.", phonetic: "/θæŋk/", example: "Thank you for your kind assistance." },
  "theme": { meaning: "주제, 테마", pos: "n.", phonetic: "/θiːm/", example: "The main theme of the novel." },
  "theme park": { meaning: "테마파크, 놀이공원", pos: "n.", phonetic: "/ˈθiːm pɑːrk/", example: "Spend a magical weekend at the fairytale theme park." },
  "theorem": { meaning: "정리(수학), 원리", pos: "n.", phonetic: "/ˈθiːərəm/", example: "The Pythagorean theorem in geometry." },
  "theory": { meaning: "이론, 학설, 원리", pos: "n.", phonetic: "/ˈθɪri/", example: "Einstein's theory of relativity." },
  "therapy": { meaning: "치료, 요법", pos: "n.", phonetic: "/ˈθerəpi/", example: "Music therapy relieves stress." },
  "thereby": { meaning: "그렇게 함으로써, 그것 때문에", pos: "ad.", phonetic: "/ˌðerˈbaɪ/", example: "Study daily, thereby mastering English." },
  "thermal": { meaning: "열의, 보온의; 온천", pos: "a./n.", phonetic: "/ˈθɜːrml/", example: "Wear warm thermal clothing in winter." },
  "thermal bath": { meaning: "온천욕, 스파 온천", pos: "n.", phonetic: "/ˌθɜːrml ˈbæθ/", example: "Relax in warm mineral-rich Hungarian thermal baths." },
  "thermos": { meaning: "보온병", pos: "n.", phonetic: "/ˈθɜːrməs/", example: "Keep hot coffee steaming for hours inside a stainless thermos." },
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
  "tipping": { meaning: "팁 주기, 팁 문화", pos: "n.", phonetic: "/ˈtɪpɪŋ/", example: "Learn local tipping customs when dining in North America." },
  "tired": { meaning: "피곤한, 지친, 싫증 난", pos: "a.", phonetic: "/ˈtaɪərd/", example: "Take a restful nap when you feel tired." },
  "tissue paper": { meaning: "화장지, 미용 티슈", pos: "n.", phonetic: "/ˈtɪʃuː ˈpeɪpər/", example: "Grab a sheet of soft tissue paper to wipe glasses." },
  "title": { meaning: "제목, 표제, 직함; 제목을 붙이다", pos: "n./v.", phonetic: "/ˈtaɪtl/", example: "Choose an engaging title for your essay." },
  "toast": { meaning: "토스트, 구운 빵; 건배하다", pos: "n./v.", phonetic: "/toʊst/", example: "Spread butter and orange marmalade on warm golden toast." },
  "toaster": { meaning: "토스터기", pos: "n.", phonetic: "/ˈtoʊstər/", example: "Drop bread slices into the toaster for three minutes." },
  "today": { meaning: "오늘, 오늘날; 오늘", pos: "n./ad.", phonetic: "/təˈdeɪ/", example: "Start learning ten new words today." },
  "toilet paper": { meaning: "화장지, 롤 휴지", pos: "n.", phonetic: "/ˈtɔɪlət ˈpeɪpər/", example: "The housekeeper replenished two extra rolls of toilet paper." },
  "toiletries": { meaning: "세면도구, 화장용품", pos: "n.", phonetic: "/ˈtɔɪlətriːz/", example: "Pack travel-sized toiletries in a clear zip-top bag." },
  "toiletry bag": { meaning: "세면도구 가방, 파우치", pos: "n.", phonetic: "/ˈtɔɪlətri bæɡ/", example: "Hang your water-resistant toiletry bag on the bathroom hook." },
  "token": { meaning: "토큰, 표시, 징표, 상품권", pos: "n.", phonetic: "/ˈtoʊkən/", example: "A gift given as a token of gratitude." },
  "tolerance": { meaning: "관용, 포용력", pos: "n.", phonetic: "/ˈtɑːlərəns/", example: "Practice tolerance and understanding." },
  "tolerate": { meaning: "용인하다, 참다, 견디다", pos: "v.", phonetic: "/ˈtɑːləreɪt/", example: "Tolerate different viewpoints with grace." },
  "tomato": { meaning: "토마토", pos: "n.", phonetic: "/təˈmeɪtoʊ/", example: "Fresh red tomatoes are good for health." },
  "tomato sauce": { meaning: "토마토 소스", pos: "n.", phonetic: "/təˈmeɪtoʊ sɔːs/", example: "Simmer crushed tomatoes and garlic into rich tomato sauce." },
  "tomorrow": { meaning: "내일; 내일에", pos: "n./ad.", phonetic: "/təˈmɔːroʊ/", example: "See you in class tomorrow morning!" },
  "tongue": { meaning: "혀, 언어", pos: "n.", phonetic: "/tʌŋ/", example: "Mother tongue language." },
  "tonkatsu": { meaning: "돈가스 (일본식 돼지고기 튀김)", pos: "n.", phonetic: "/tɔːnˈkɑːtsuː/", example: "Order thick-cut pork loin tonkatsu with sesame dip." },
  "tooth": { meaning: "이, 치아 (복수: teeth)", pos: "n.", phonetic: "/tuːθ/", example: "Brush your teeth three times a day." },
  "toothache": { meaning: "치통", pos: "n.", phonetic: "/ˈtuːθeɪk/", example: "Visit a dentist immediately if you experience severe toothache." },
  "toothbrush": { meaning: "칫솔", pos: "n.", phonetic: "/ˈtuːθbrʌʃ/", example: "Pack a compact travel electric toothbrush." },
  "toothpaste": { meaning: "치약", pos: "n.", phonetic: "/ˈtuːθpeɪst/", example: "Squeeze minty fluoride toothpaste onto your brush." },
  "topic": { meaning: "주제, 화제", pos: "n.", phonetic: "/ˈtɑːpɪk/", example: "Choose an interesting presentation topic." },
  "topology": { meaning: "위상수학, 지세", pos: "n.", phonetic: "/təˈpɑːlədʒi/", example: "Network topology configurations." },
  "touch": { meaning: "만지다, 감동시키다; 촉감", pos: "v./n.", phonetic: "/tʌtʃ/", example: "Touch the screen to start the quiz." },
  "tour basket": { meaning: "tour basket (일상·여행 표현)", pos: "n.", phonetic: "/tour basket/", example: "Enjoy the wonderful tour basket during your trip." },
  "tour booth": { meaning: "tour booth (일상·여행 표현)", pos: "n.", phonetic: "/tour booth/", example: "Enjoy the wonderful tour booth during your trip." },
  "tour breeze": { meaning: "tour breeze (일상·여행 표현)", pos: "n.", phonetic: "/tour breeze/", example: "Enjoy the wonderful tour breeze during your trip." },
  "tour buffet": { meaning: "tour buffet (일상·여행 표현)", pos: "n.", phonetic: "/tour buffet/", example: "Enjoy the wonderful tour buffet during your trip." },
  "tour bus": { meaning: "관광 버스", pos: "n.", phonetic: "/ˈtʊr bʌs/", example: "Board the air-conditioned tour bus for a countryside excursion." },
  "tour cafe": { meaning: "tour cafe (일상·여행 표현)", pos: "n.", phonetic: "/tour cafe/", example: "Enjoy the wonderful tour cafe during your trip." },
  "tour card": { meaning: "tour card (일상·여행 표현)", pos: "n.", phonetic: "/tour card/", example: "Enjoy the wonderful tour card during your trip." },
  "tour corner": { meaning: "tour corner (일상·여행 표현)", pos: "n.", phonetic: "/tour corner/", example: "Enjoy the wonderful tour corner during your trip." },
  "tour counter": { meaning: "tour counter (일상·여행 표현)", pos: "n.", phonetic: "/tour counter/", example: "Enjoy the wonderful tour counter during your trip." },
  "tour deck": { meaning: "tour deck (일상·여행 표현)", pos: "n.", phonetic: "/tour deck/", example: "Enjoy the wonderful tour deck during your trip." },
  "tour express": { meaning: "tour express (일상·여행 표현)", pos: "n.", phonetic: "/tour express/", example: "Enjoy the wonderful tour express during your trip." },
  "tour fare": { meaning: "tour fare (일상·여행 표현)", pos: "n.", phonetic: "/tour fare/", example: "Enjoy the wonderful tour fare during your trip." },
  "tour guide": { meaning: "여행 가이드, 관광 안내원", pos: "n.", phonetic: "/ˈtʊr ɡaɪd/", example: "Follow our tour guide through the historic museum galleries." },
  "tour kiosk": { meaning: "tour kiosk (일상·여행 표현)", pos: "n.", phonetic: "/tour kiosk/", example: "Enjoy the wonderful tour kiosk during your trip." },
  "tour line": { meaning: "tour line (일상·여행 표현)", pos: "n.", phonetic: "/tour line/", example: "Enjoy the wonderful tour line during your trip." },
  "tour lounge": { meaning: "tour lounge (일상·여행 표현)", pos: "n.", phonetic: "/tour lounge/", example: "Enjoy the wonderful tour lounge during your trip." },
  "tour market": { meaning: "tour market (일상·여행 표현)", pos: "n.", phonetic: "/tour market/", example: "Enjoy the wonderful tour market during your trip." },
  "tour pass": { meaning: "tour pass (일상·여행 표현)", pos: "n.", phonetic: "/tour pass/", example: "Enjoy the wonderful tour pass during your trip." },
  "tour platter": { meaning: "tour platter (일상·여행 표현)", pos: "n.", phonetic: "/tour platter/", example: "Enjoy the wonderful tour platter during your trip." },
  "tour room": { meaning: "tour room (일상·여행 표현)", pos: "n.", phonetic: "/tour room/", example: "Enjoy the wonderful tour room during your trip." },
  "tour shuttle": { meaning: "tour shuttle (일상·여행 표현)", pos: "n.", phonetic: "/tour shuttle/", example: "Enjoy the wonderful tour shuttle during your trip." },
  "tour special": { meaning: "tour special (일상·여행 표현)", pos: "n.", phonetic: "/tour special/", example: "Enjoy the wonderful tour special during your trip." },
  "tour spot": { meaning: "tour spot (일상·여행 표현)", pos: "n.", phonetic: "/tour spot/", example: "Enjoy the wonderful tour spot during your trip." },
  "tour station": { meaning: "tour station (일상·여행 표현)", pos: "n.", phonetic: "/tour station/", example: "Enjoy the wonderful tour station during your trip." },
  "tour suite": { meaning: "tour suite (일상·여행 표현)", pos: "n.", phonetic: "/tour suite/", example: "Enjoy the wonderful tour suite during your trip." },
  "tour table": { meaning: "tour table (일상·여행 표현)", pos: "n.", phonetic: "/tour table/", example: "Enjoy the wonderful tour table during your trip." },
  "tour ticket": { meaning: "tour ticket (일상·여행 표현)", pos: "n.", phonetic: "/tour ticket/", example: "Enjoy the wonderful tour ticket during your trip." },
  "tour tour": { meaning: "tour tour (일상·여행 표현)", pos: "n.", phonetic: "/tour tour/", example: "Enjoy the wonderful tour tour during your trip." },
  "tour trail": { meaning: "tour trail (일상·여행 표현)", pos: "n.", phonetic: "/tour trail/", example: "Enjoy the wonderful tour trail during your trip." },
  "tour view": { meaning: "tour view (일상·여행 표현)", pos: "n.", phonetic: "/tour view/", example: "Enjoy the wonderful tour view during your trip." },
  "tour walk": { meaning: "tour walk (일상·여행 표현)", pos: "n.", phonetic: "/tour walk/", example: "Enjoy the wonderful tour walk during your trip." },
  "tourism": { meaning: "관광, 관광업", pos: "n.", phonetic: "/ˈtʊrɪzəm/", example: "Eco-tourism promotes environmental conservation and local culture." },
  "tourist attraction": { meaning: "관광 명소", pos: "n.", phonetic: "/ˈtʊrɪst əˌtrækʃn/", example: "The ancient stone castle is a world-famous tourist attraction." },
  "tourist map": { meaning: "관광 지도", pos: "n.", phonetic: "/ˈtʊrɪst mæp/", example: "Mark must-visit cafes on your foldable tourist map." },
  "towel": { meaning: "수건, 타월", pos: "n.", phonetic: "/ˈtaʊəl/", example: "Dry your hands with a clean towel." },
  "towel rack": { meaning: "수건걸이", pos: "n.", phonetic: "/ˈtaʊəl ræk/", example: "Hang damp bath towels neatly over the heated towel rack." },
  "town": { meaning: "마을, 읍, 도시", pos: "n.", phonetic: "/taʊn/", example: "Live in a peaceful rural town." },
  "toxic": { meaning: "유독한, 해로운", pos: "a.", phonetic: "/ˈtɑːksɪk/", example: "Avoid toxic chemicals." },
  "toy": { meaning: "장난감", pos: "n.", phonetic: "/tɔɪ/", example: "Children love playing with creative toys." },
  "trace": { meaning: "추적하다, 밝혀내다; 자취, 흔적", pos: "v./n.", phonetic: "/treɪs/", example: "Trace the origin of English words." },
  "tradition": { meaning: "전통, 관습", pos: "n.", phonetic: "/trəˈdɪʃn/", example: "Respect noble cultural traditions." },
  "traffic card": { meaning: "교통카드", pos: "n.", phonetic: "/ˈtræfɪk kɑːrd/", example: "Recharge your prepaid transit traffic card at the station." },
  "trail mix": { meaning: "트레일 믹스 (견과·건과일 간식)", pos: "n.", phonetic: "/ˈtreɪl mɪks/", example: "Munch on almond and cranberry trail mix while hiking." },
  "train": { meaning: "기차, 열차; 훈련하다", pos: "n./v.", phonetic: "/treɪn/", example: "Take the high-speed KTX train." },
  "train basket": { meaning: "train basket (일상·여행 표현)", pos: "n.", phonetic: "/train basket/", example: "Enjoy the wonderful train basket during your trip." },
  "train booth": { meaning: "train booth (일상·여행 표현)", pos: "n.", phonetic: "/train booth/", example: "Enjoy the wonderful train booth during your trip." },
  "train breeze": { meaning: "train breeze (일상·여행 표현)", pos: "n.", phonetic: "/train breeze/", example: "Enjoy the wonderful train breeze during your trip." },
  "train buffet": { meaning: "train buffet (일상·여행 표현)", pos: "n.", phonetic: "/train buffet/", example: "Enjoy the wonderful train buffet during your trip." },
  "train cafe": { meaning: "train cafe (일상·여행 표현)", pos: "n.", phonetic: "/train cafe/", example: "Enjoy the wonderful train cafe during your trip." },
  "train card": { meaning: "train card (일상·여행 표현)", pos: "n.", phonetic: "/train card/", example: "Enjoy the wonderful train card during your trip." },
  "train corner": { meaning: "train corner (일상·여행 표현)", pos: "n.", phonetic: "/train corner/", example: "Enjoy the wonderful train corner during your trip." },
  "train counter": { meaning: "train counter (일상·여행 표현)", pos: "n.", phonetic: "/train counter/", example: "Enjoy the wonderful train counter during your trip." },
  "train deck": { meaning: "train deck (일상·여행 표현)", pos: "n.", phonetic: "/train deck/", example: "Enjoy the wonderful train deck during your trip." },
  "train express": { meaning: "train express (일상·여행 표현)", pos: "n.", phonetic: "/train express/", example: "Enjoy the wonderful train express during your trip." },
  "train fare": { meaning: "train fare (일상·여행 표현)", pos: "n.", phonetic: "/train fare/", example: "Enjoy the wonderful train fare during your trip." },
  "train guide": { meaning: "train guide (일상·여행 표현)", pos: "n.", phonetic: "/train guide/", example: "Enjoy the wonderful train guide during your trip." },
  "train kiosk": { meaning: "train kiosk (일상·여행 표현)", pos: "n.", phonetic: "/train kiosk/", example: "Enjoy the wonderful train kiosk during your trip." },
  "train line": { meaning: "train line (일상·여행 표현)", pos: "n.", phonetic: "/train line/", example: "Enjoy the wonderful train line during your trip." },
  "train lounge": { meaning: "train lounge (일상·여행 표현)", pos: "n.", phonetic: "/train lounge/", example: "Enjoy the wonderful train lounge during your trip." },
  "train market": { meaning: "train market (일상·여행 표현)", pos: "n.", phonetic: "/train market/", example: "Enjoy the wonderful train market during your trip." },
  "train pass": { meaning: "train pass (일상·여행 표현)", pos: "n.", phonetic: "/train pass/", example: "Enjoy the wonderful train pass during your trip." },
  "train platter": { meaning: "train platter (일상·여행 표현)", pos: "n.", phonetic: "/train platter/", example: "Enjoy the wonderful train platter during your trip." },
  "train room": { meaning: "train room (일상·여행 표현)", pos: "n.", phonetic: "/train room/", example: "Enjoy the wonderful train room during your trip." },
  "train shuttle": { meaning: "train shuttle (일상·여행 표현)", pos: "n.", phonetic: "/train shuttle/", example: "Enjoy the wonderful train shuttle during your trip." },
  "train special": { meaning: "train special (일상·여행 표현)", pos: "n.", phonetic: "/train special/", example: "Enjoy the wonderful train special during your trip." },
  "train spot": { meaning: "train spot (일상·여행 표현)", pos: "n.", phonetic: "/train spot/", example: "Enjoy the wonderful train spot during your trip." },
  "train station": { meaning: "기차역", pos: "n.", phonetic: "/train station/", example: "Enjoy the wonderful train station during your trip." },
  "train suite": { meaning: "train suite (일상·여행 표현)", pos: "n.", phonetic: "/train suite/", example: "Enjoy the wonderful train suite during your trip." },
  "train table": { meaning: "train table (일상·여행 표현)", pos: "n.", phonetic: "/train table/", example: "Enjoy the wonderful train table during your trip." },
  "train ticket": { meaning: "기차표, 열차 승차권", pos: "n.", phonetic: "/ˈtreɪn ˈtɪkɪt/", example: "Show your reserved seat train ticket to the conductor." },
  "train tour": { meaning: "train tour (일상·여행 표현)", pos: "n.", phonetic: "/train tour/", example: "Enjoy the wonderful train tour during your trip." },
  "train trail": { meaning: "train trail (일상·여행 표현)", pos: "n.", phonetic: "/train trail/", example: "Enjoy the wonderful train trail during your trip." },
  "train view": { meaning: "train view (일상·여행 표현)", pos: "n.", phonetic: "/train view/", example: "Enjoy the wonderful train view during your trip." },
  "train walk": { meaning: "train walk (일상·여행 표현)", pos: "n.", phonetic: "/train walk/", example: "Enjoy the wonderful train walk during your trip." },
  "trait": { meaning: "특성, 특징, 이목구비", pos: "n.", phonetic: "/treɪt/", example: "Perseverance is a noble human trait." },
  "trajectory": { meaning: "궤적, 궤도, 경로", pos: "n.", phonetic: "/trəˈdʒektəri/", example: "A soaring upward learning trajectory." },
  "transaction": { meaning: "거래, 매매, 처리", pos: "n.", phonetic: "/trænˈzækʃn/", example: "Secure online banking transactions." },
  "transcend": { meaning: "초월하다, 능가하다", pos: "v.", phonetic: "/trænˈsend/", example: "Transcend past limits through study." },
  "transform": { meaning: "변형시키다, 탈바꿈하다", pos: "v.", phonetic: "/trænsˈfɔːrm/", example: "Transform your English vocabulary size." },
  "transit basket": { meaning: "transit basket (일상·여행 표현)", pos: "n.", phonetic: "/transit basket/", example: "Enjoy the wonderful transit basket during your trip." },
  "transit booth": { meaning: "transit booth (일상·여행 표현)", pos: "n.", phonetic: "/transit booth/", example: "Enjoy the wonderful transit booth during your trip." },
  "transit breeze": { meaning: "transit breeze (일상·여행 표현)", pos: "n.", phonetic: "/transit breeze/", example: "Enjoy the wonderful transit breeze during your trip." },
  "transit buffet": { meaning: "transit buffet (일상·여행 표현)", pos: "n.", phonetic: "/transit buffet/", example: "Enjoy the wonderful transit buffet during your trip." },
  "transit cafe": { meaning: "transit cafe (일상·여행 표현)", pos: "n.", phonetic: "/transit cafe/", example: "Enjoy the wonderful transit cafe during your trip." },
  "transit card": { meaning: "대중교통 카드", pos: "n.", phonetic: "/ˈtrænzɪt kɑːrd/", example: "Tap your contactless transit card at the subway turnstile." },
  "transit corner": { meaning: "transit corner (일상·여행 표현)", pos: "n.", phonetic: "/transit corner/", example: "Enjoy the wonderful transit corner during your trip." },
  "transit counter": { meaning: "transit counter (일상·여행 표현)", pos: "n.", phonetic: "/transit counter/", example: "Enjoy the wonderful transit counter during your trip." },
  "transit deck": { meaning: "transit deck (일상·여행 표현)", pos: "n.", phonetic: "/transit deck/", example: "Enjoy the wonderful transit deck during your trip." },
  "transit express": { meaning: "transit express (일상·여행 표현)", pos: "n.", phonetic: "/transit express/", example: "Enjoy the wonderful transit express during your trip." },
  "transit fare": { meaning: "transit fare (일상·여행 표현)", pos: "n.", phonetic: "/transit fare/", example: "Enjoy the wonderful transit fare during your trip." },
  "transit guide": { meaning: "transit guide (일상·여행 표현)", pos: "n.", phonetic: "/transit guide/", example: "Enjoy the wonderful transit guide during your trip." },
  "transit kiosk": { meaning: "transit kiosk (일상·여행 표현)", pos: "n.", phonetic: "/transit kiosk/", example: "Enjoy the wonderful transit kiosk during your trip." },
  "transit line": { meaning: "transit line (일상·여행 표현)", pos: "n.", phonetic: "/transit line/", example: "Enjoy the wonderful transit line during your trip." },
  "transit lounge": { meaning: "transit lounge (일상·여행 표현)", pos: "n.", phonetic: "/transit lounge/", example: "Enjoy the wonderful transit lounge during your trip." },
  "transit market": { meaning: "transit market (일상·여행 표현)", pos: "n.", phonetic: "/transit market/", example: "Enjoy the wonderful transit market during your trip." },
  "transit pass": { meaning: "transit pass (일상·여행 표현)", pos: "n.", phonetic: "/transit pass/", example: "Enjoy the wonderful transit pass during your trip." },
  "transit platter": { meaning: "transit platter (일상·여행 표현)", pos: "n.", phonetic: "/transit platter/", example: "Enjoy the wonderful transit platter during your trip." },
  "transit room": { meaning: "transit room (일상·여행 표현)", pos: "n.", phonetic: "/transit room/", example: "Enjoy the wonderful transit room during your trip." },
  "transit shuttle": { meaning: "transit shuttle (일상·여행 표현)", pos: "n.", phonetic: "/transit shuttle/", example: "Enjoy the wonderful transit shuttle during your trip." },
  "transit special": { meaning: "transit special (일상·여행 표현)", pos: "n.", phonetic: "/transit special/", example: "Enjoy the wonderful transit special during your trip." },
  "transit spot": { meaning: "transit spot (일상·여행 표현)", pos: "n.", phonetic: "/transit spot/", example: "Enjoy the wonderful transit spot during your trip." },
  "transit station": { meaning: "transit station (일상·여행 표현)", pos: "n.", phonetic: "/transit station/", example: "Enjoy the wonderful transit station during your trip." },
  "transit suite": { meaning: "transit suite (일상·여행 표현)", pos: "n.", phonetic: "/transit suite/", example: "Enjoy the wonderful transit suite during your trip." },
  "transit table": { meaning: "transit table (일상·여행 표현)", pos: "n.", phonetic: "/transit table/", example: "Enjoy the wonderful transit table during your trip." },
  "transit ticket": { meaning: "transit ticket (일상·여행 표현)", pos: "n.", phonetic: "/transit ticket/", example: "Enjoy the wonderful transit ticket during your trip." },
  "transit tour": { meaning: "transit tour (일상·여행 표현)", pos: "n.", phonetic: "/transit tour/", example: "Enjoy the wonderful transit tour during your trip." },
  "transit trail": { meaning: "transit trail (일상·여행 표현)", pos: "n.", phonetic: "/transit trail/", example: "Enjoy the wonderful transit trail during your trip." },
  "transit view": { meaning: "transit view (일상·여행 표현)", pos: "n.", phonetic: "/transit view/", example: "Enjoy the wonderful transit view during your trip." },
  "transit walk": { meaning: "transit walk (일상·여행 표현)", pos: "n.", phonetic: "/transit walk/", example: "Enjoy the wonderful transit walk during your trip." },
  "transition": { meaning: "이행, 과도기, 전환", pos: "n.", phonetic: "/trænˈzɪʃn/", example: "The transition from middle to high school." },
  "translate": { meaning: "번역하다, 통역하다", pos: "v.", phonetic: "/trænzˈleɪt/", example: "Translate English sentences into natural Korean." },
  "transmit": { meaning: "전송하다, 전달하다", pos: "v.", phonetic: "/trænzˈmɪt/", example: "Transmit knowledge across generations." },
  "transparent": { meaning: "투명한, 명백한", pos: "a.", phonetic: "/trænsˈpærənt/", example: "Clear transparent glass windows." },
  "transport": { meaning: "수송하다, 운송하다; 수송", pos: "v./n.", phonetic: "/ˈtrænspɔːrt/", example: "Public transportation systems." },
  "trauma": { meaning: "정신적 외상, 트라우마", pos: "n.", phonetic: "/ˈtraʊmə/", example: "Overcome emotional trauma with support." },
  "travel": { meaning: "여행하다; 여행", pos: "v./n.", phonetic: "/ˈtrævl/", example: "Travel to exciting new countries." },
  "travel agency": { meaning: "여행사", pos: "n.", phonetic: "/ˈtrævl ˈeɪdʒənsi/", example: "Book customized honeymoon packages through a trusted travel agency." },
  "travel basket": { meaning: "travel basket (일상·여행 표현)", pos: "n.", phonetic: "/travel basket/", example: "Enjoy the wonderful travel basket during your trip." },
  "travel booth": { meaning: "travel booth (일상·여행 표현)", pos: "n.", phonetic: "/travel booth/", example: "Enjoy the wonderful travel booth during your trip." },
  "travel breeze": { meaning: "travel breeze (일상·여행 표현)", pos: "n.", phonetic: "/travel breeze/", example: "Enjoy the wonderful travel breeze during your trip." },
  "travel buffet": { meaning: "travel buffet (일상·여행 표현)", pos: "n.", phonetic: "/travel buffet/", example: "Enjoy the wonderful travel buffet during your trip." },
  "travel cafe": { meaning: "travel cafe (일상·여행 표현)", pos: "n.", phonetic: "/travel cafe/", example: "Enjoy the wonderful travel cafe during your trip." },
  "travel card": { meaning: "travel card (일상·여행 표현)", pos: "n.", phonetic: "/travel card/", example: "Enjoy the wonderful travel card during your trip." },
  "travel corner": { meaning: "travel corner (일상·여행 표현)", pos: "n.", phonetic: "/travel corner/", example: "Enjoy the wonderful travel corner during your trip." },
  "travel counter": { meaning: "travel counter (일상·여행 표현)", pos: "n.", phonetic: "/travel counter/", example: "Enjoy the wonderful travel counter during your trip." },
  "travel deck": { meaning: "travel deck (일상·여행 표현)", pos: "n.", phonetic: "/travel deck/", example: "Enjoy the wonderful travel deck during your trip." },
  "travel express": { meaning: "travel express (일상·여행 표현)", pos: "n.", phonetic: "/travel express/", example: "Enjoy the wonderful travel express during your trip." },
  "travel fare": { meaning: "travel fare (일상·여행 표현)", pos: "n.", phonetic: "/travel fare/", example: "Enjoy the wonderful travel fare during your trip." },
  "travel guide": { meaning: "여행 가이드북, 여행 안내", pos: "n.", phonetic: "/travel guide/", example: "Enjoy the wonderful travel guide during your trip." },
  "travel insurance": { meaning: "여행자 보험", pos: "n.", phonetic: "/ˈtrævl ɪnˌʃʊrəns/", example: "Always purchase comprehensive overseas travel insurance." },
  "travel kiosk": { meaning: "travel kiosk (일상·여행 표현)", pos: "n.", phonetic: "/travel kiosk/", example: "Enjoy the wonderful travel kiosk during your trip." },
  "travel line": { meaning: "travel line (일상·여행 표현)", pos: "n.", phonetic: "/travel line/", example: "Enjoy the wonderful travel line during your trip." },
  "travel lounge": { meaning: "travel lounge (일상·여행 표현)", pos: "n.", phonetic: "/travel lounge/", example: "Enjoy the wonderful travel lounge during your trip." },
  "travel market": { meaning: "travel market (일상·여행 표현)", pos: "n.", phonetic: "/travel market/", example: "Enjoy the wonderful travel market during your trip." },
  "travel mug": { meaning: "텀블러, 여행용 보온 머그", pos: "n.", phonetic: "/ˈtrævl mʌɡ/", example: "Fill your leak-proof travel mug with hot brewed tea." },
  "travel pass": { meaning: "travel pass (일상·여행 표현)", pos: "n.", phonetic: "/travel pass/", example: "Enjoy the wonderful travel pass during your trip." },
  "travel pillow": { meaning: "여행용 목베개", pos: "n.", phonetic: "/ˈtrævl ˈpɪloʊ/", example: "Support your neck on long haul flights with a travel pillow." },
  "travel platter": { meaning: "travel platter (일상·여행 표현)", pos: "n.", phonetic: "/travel platter/", example: "Enjoy the wonderful travel platter during your trip." },
  "travel room": { meaning: "travel room (일상·여행 표현)", pos: "n.", phonetic: "/travel room/", example: "Enjoy the wonderful travel room during your trip." },
  "travel shuttle": { meaning: "travel shuttle (일상·여행 표현)", pos: "n.", phonetic: "/travel shuttle/", example: "Enjoy the wonderful travel shuttle during your trip." },
  "travel special": { meaning: "travel special (일상·여행 표현)", pos: "n.", phonetic: "/travel special/", example: "Enjoy the wonderful travel special during your trip." },
  "travel spot": { meaning: "travel spot (일상·여행 표현)", pos: "n.", phonetic: "/travel spot/", example: "Enjoy the wonderful travel spot during your trip." },
  "travel station": { meaning: "travel station (일상·여행 표현)", pos: "n.", phonetic: "/travel station/", example: "Enjoy the wonderful travel station during your trip." },
  "travel suite": { meaning: "travel suite (일상·여행 표현)", pos: "n.", phonetic: "/travel suite/", example: "Enjoy the wonderful travel suite during your trip." },
  "travel table": { meaning: "travel table (일상·여행 표현)", pos: "n.", phonetic: "/travel table/", example: "Enjoy the wonderful travel table during your trip." },
  "travel ticket": { meaning: "travel ticket (일상·여행 표현)", pos: "n.", phonetic: "/travel ticket/", example: "Enjoy the wonderful travel ticket during your trip." },
  "travel tour": { meaning: "travel tour (일상·여행 표현)", pos: "n.", phonetic: "/travel tour/", example: "Enjoy the wonderful travel tour during your trip." },
  "travel trail": { meaning: "travel trail (일상·여행 표현)", pos: "n.", phonetic: "/travel trail/", example: "Enjoy the wonderful travel trail during your trip." },
  "travel view": { meaning: "travel view (일상·여행 표현)", pos: "n.", phonetic: "/travel view/", example: "Enjoy the wonderful travel view during your trip." },
  "travel walk": { meaning: "travel walk (일상·여행 표현)", pos: "n.", phonetic: "/travel walk/", example: "Enjoy the wonderful travel walk during your trip." },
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
  "tripod": { meaning: "삼각대", pos: "n.", phonetic: "/ˈtraɪpɑːd/", example: "Set your smartphone on a lightweight tripod for group photos." },
  "triumph": { meaning: "승리, 대성공; 승리하다", pos: "n./v.", phonetic: "/ˈtraɪʌmf/", example: "Celebrate your magnificent English triumph!" },
  "trolley": { meaning: "트롤리 버스, 손수레, 카트", pos: "n.", phonetic: "/ˈtrɑːli/", example: "Ride the vintage historic downtown sightseeing trolley." },
  "trophy": { meaning: "트로피, 우승컵", pos: "n.", phonetic: "/ˈtroʊfi/", example: "Hold up the spelling bee championship trophy." },
  "tropical": { meaning: "열대의, 열대 지방의", pos: "a.", phonetic: "/ˈtrɑːpɪkl/", example: "Lush green tropical rainforests." },
  "truck": { meaning: "트럭, 화물차", pos: "n.", phonetic: "/trʌk/", example: "The truck delivers fresh groceries." },
  "trust": { meaning: "신뢰하다, 믿다; 신뢰", pos: "v./n.", phonetic: "/trʌst/", example: "Build trust with your friends." },
  "truth": { meaning: "진실, 사실, 진리", pos: "n.", phonetic: "/truːθ/", example: "Seek the truth through science." },
  "t-shirt": { meaning: "티셔츠", pos: "n.", phonetic: "/ˈtiː ʃɜːrt/", example: "Buy a cotton souvenir T-shirt with the city skyline logo." },
  "tuna sandwich": { meaning: "참치 샌드위치", pos: "n.", phonetic: "/ˈtuːnə ˈsænwɪtʃ/", example: "Order a toasted tuna sandwich with melted cheddar cheese." },
  "turkey wrap": { meaning: "칠면조고기 랩 샌드위치", pos: "n.", phonetic: "/ˈtɜːrki ræp/", example: "Grab a fresh smoked turkey wrap with honey mustard." },
  "turn": { meaning: "돌다, 회전하다, 차례가 되다; 차례", pos: "v./n.", phonetic: "/tɜːrn/", example: "It is your turn to solve the quiz." },
  "turtleneck": { meaning: "터틀넥, 목폴라 스웨터", pos: "n.", phonetic: "/ˈtɜːrtlnek/", example: "Wear a soft black wool turtleneck sweater in winter." },
  "twilight": { meaning: "황혼, 땅거미", pos: "n.", phonetic: "/ˈtwaɪlaɪt/", example: "The soft purple glow of twilight." },
  "twin bed": { meaning: "트윈 베드 (1인용 침대 2개)", pos: "n.", phonetic: "/ˌtwɪn ˈbed/", example: "Reserve a standard room with comfortable twin beds." },
  "twin room": { meaning: "트윈룸 (싱글침대 2개 객실)", pos: "n.", phonetic: "/ˌtwɪn ˈruːm/", example: "Friends traveling together often book a twin room." },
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
  "unlimited pass": { meaning: "무제한 패스, 무제한 탑승권", pos: "n.", phonetic: "/ʌnˈlɪmɪtɪd pæs/", example: "Travel freely for 24 hours with an unlimited subway pass." },
  "unpack": { meaning: "짐을 풀다", pos: "v.", phonetic: "/ˌʌnˈpæk/", example: "Unpack your clothes and hang them in the hotel closet." },
  "unprecedented": { meaning: "전례 없는, 유례없는", pos: "a.", phonetic: "/ʌnˈpresɪdentɪd/", example: "Unprecedented technological progress." },
  "upgrade": { meaning: "업그레이드하다, 향상시키다", pos: "v./n.", phonetic: "/ˌʌpˈɡreɪd/", example: "Upgrade your vocabulary to 3,000 words." },
  "uphold": { meaning: "유지하다, 옹호하다", pos: "v.", phonetic: "/ʌpˈhoʊld/", example: "Uphold academic honesty and integrity." },
  "urban": { meaning: "도시의, 도회지의", pos: "a.", phonetic: "/ˈɜːrbən/", example: "Urban public transit systems." },
  "urge": { meaning: "촉구하다, 강력히 권하다; 충동", pos: "v./n.", phonetic: "/ɜːrdʒ/", example: "Teachers urge daily reading." },
  "urgent": { meaning: "긴급한, 시급한", pos: "a.", phonetic: "/ˈɜːrdʒənt/", example: "An urgent medical emergency." },
  "usb cable": { meaning: "USB 케이블", pos: "n.", phonetic: "/ˌjuː es ˈbiː ˈkeɪbl/", example: "Connect your camera to the laptop with a USB cable." },
  "usb drive": { meaning: "USB 메모리", pos: "n.", phonetic: "/ˌjuː es ˈbiː draɪv/", example: "Back up your travel photos onto a portable USB drive." },
  "user": { meaning: "사용자, 이용자, 유저", pos: "n.", phonetic: "/ˈjuːzər/", example: "Provide a seamless user experience." },
  "utilize": { meaning: "활용하다, 이용하다", pos: "v.", phonetic: "/ˈjuːtəlaɪz/", example: "Utilize spaced repetition flashcards." },
  "vacant": { meaning: "비어 있는, 공석의", pos: "a.", phonetic: "/ˈveɪkənt/", example: "Sit in the vacant classroom seat." },
  "vacation": { meaning: "방학, 휴가", pos: "n.", phonetic: "/veɪˈkeɪʃn/", example: "Enjoy a restful summer vacation." },
  "vacation rental": { meaning: "휴가용 임대 주택, 에어비앤비형 숙소", pos: "n.", phonetic: "/veɪˈkeɪʃn ˈrentl/", example: "Rent a spacious 3-bedroom vacation rental with private pool." },
  "vague": { meaning: "모호한, 희미한, 애매한", pos: "a.", phonetic: "/veɪɡ/", example: "Avoid vague generalizations in essays." },
  "valet parking": { meaning: "발레파킹, 대리 주차", pos: "n.", phonetic: "/væˈleɪ ˈpɑːrkɪŋ/", example: "Leave your car keys with the hotel valet parking attendant." },
  "valid": { meaning: "유효한, 타당한, 확실한", pos: "a.", phonetic: "/ˈvælɪd/", example: "A valid scientific argument." },
  "validate": { meaning: "입증하다, 유효하게 하다", pos: "v.", phonetic: "/ˈvælɪdeɪt/", example: "Validate your study progress with tests." },
  "validity": { meaning: "타당성, 유효성", pos: "n.", phonetic: "/vəˈlɪdəti/", example: "Verify the scientific validity of hypotheses." },
  "valor": { meaning: "용기, 용맹", pos: "n.", phonetic: "/ˈvælər/", example: "Decorate heroes for great valor." },
  "valuable": { meaning: "가치 있는, 귀중한", pos: "a.", phonetic: "/ˈvæljuəbl/", example: "Learn 3,000 valuable English words." },
  "value": { meaning: "가치, 값; 소중히 여기다", pos: "n./v.", phonetic: "/ˈvæljuː/", example: "Honesty is a core value in life." },
  "vanilla latte": { meaning: "바닐라 라테", pos: "n.", phonetic: "/vəˈnɪlə ˈlɑːteɪ/", example: "Order an iced vanilla latte with extra shot of espresso." },
  "vanish": { meaning: "사라지다, 자취를 감추다", pos: "v.", phonetic: "/ˈvænɪʃ/", example: "Clouds vanish in bright sunshine." },
  "vapor": { meaning: "증기, 수증기", pos: "n.", phonetic: "/ˈveɪpər/", example: "Water vapor rises and forms clouds." },
  "variable": { meaning: "변수; 변하기 쉬운", pos: "n./a.", phonetic: "/ˈveriəbl/", example: "Solve for variable X in algebra." },
  "variation": { meaning: "변화, 변형, 차이", pos: "n.", phonetic: "/ˌveriˈeɪʃn/", example: "Observe phonetic dialect variations." },
  "variety": { meaning: "다양성, 품종, 여러 가지", pos: "n.", phonetic: "/vəˈraɪəti/", example: "A wide variety of English study modes." },
  "various": { meaning: "다양한, 여러 가지의", pos: "a.", phonetic: "/ˈveriəs/", example: "Practice various quiz formats." },
  "vary": { meaning: "다양하다, 다르다, 바꾸다", pos: "v.", phonetic: "/ˈveri/", example: "Opinions vary among students." },
  "vast": { meaning: "광대한, 방대한, 거대한", pos: "a.", phonetic: "/væst/", example: "The vast ocean of knowledge." },
  "vector": { meaning: "벡터, 방향량", pos: "n.", phonetic: "/ˈvektər/", example: "Calculate velocity vectors in physics." },
  "vegan burger": { meaning: "비건 버거, 식물성 패티 버거", pos: "n.", phonetic: "/ˈviːɡən ˈbɜːrɡər/", example: "Taste a plant-based vegan burger with grilled avocado." },
  "vehicle": { meaning: "탈것, 차량, 수단", pos: "n.", phonetic: "/ˈviːɪkl/", example: "Electric vehicles reduce pollution." },
  "vending machine": { meaning: "자동판매기, 자판기", pos: "n.", phonetic: "/ˈvendɪŋ məʃiːn/", example: "Buy cold canned green tea from the platform vending machine." },
  "venti size": { meaning: "벤티 사이즈 (대용량 음료)", pos: "n.", phonetic: "/ˈventi saɪz/", example: "Upgrade your iced americano to a venti size." },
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
  "visa application": { meaning: "비자 신청", pos: "n.", phonetic: "/ˈviːzə ˌæplɪˈkeɪʃn/", example: "Submit your online visa application two weeks before departure." },
  "visa on arrival": { meaning: "도착 비자", pos: "n.", phonetic: "/ˌviːzə ɑːn əˈraɪvl/", example: "Pay the required entry fee to obtain a 30-day visa on arrival." },
  "visible": { meaning: "눈에 보이는, 뚜렷한", pos: "a.", phonetic: "/ˈvɪzəbl/", example: "Visible daily improvement in English." },
  "vision": { meaning: "비전, 시력, 미래상, 통찰", pos: "n.", phonetic: "/ˈvɪʒn/", example: "Have a clear vision for your future." },
  "visionary": { meaning: "선견지명 있는; 비전가", pos: "a./n.", phonetic: "/ˈvɪʒəneri/", example: "A visionary educator inspiring students." },
  "visit": { meaning: "방문하다, 찾아가다; 방문", pos: "v./n.", phonetic: "/ˈvɪzɪt/", example: "Visit grandparents during holidays." },
  "visitor center": { meaning: "방문자 센터, 관광 안내소", pos: "n.", phonetic: "/ˈvɪzɪtər ˈsentər/", example: "Pick up national park trail maps at the visitor center." },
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
  "waffle": { meaning: "와플", pos: "n.", phonetic: "/ˈwɑːfl/", example: "Top crisp Belgian waffles with strawberries and whipped cream." },
  "wage": { meaning: "임금, 급여", pos: "n.", phonetic: "/weɪdʒ/", example: "Raise the minimum wage." },
  "wait": { meaning: "기다리다, 대기하다", pos: "v.", phonetic: "/weɪt/", example: "Wait for the green pedestrian light." },
  "wake-up call": { meaning: "모닝콜, 기상 알림 서비스", pos: "n.", phonetic: "/ˈweɪk ʌp kɔːl/", example: "Request a 6:00 AM wake-up call from the front desk." },
  "walk": { meaning: "걷다, 산책하다; 산책", pos: "v./n.", phonetic: "/wɔːk/", example: "Walk thirty minutes every morning." },
  "walking tour": { meaning: "도보 여행, 워킹 투어", pos: "n.", phonetic: "/ˈwɔːkɪŋ tʊr/", example: "Join a guided architectural walking tour through Old Town." },
  "wall": { meaning: "벽, 담, 성벽", pos: "n.", phonetic: "/wɔːl/", example: "Hang a world map on the bedroom wall." },
  "wallet": { meaning: "지갑", pos: "n.", phonetic: "/ˈwɑːlɪt/", example: "Keep your transit pass and credit cards secure in your wallet." },
  "wander": { meaning: "거닐다, 헤매다", pos: "v.", phonetic: "/ˈwɑːndər/", example: "Wander through the peaceful library." },
  "want": { meaning: "원하다, 바라다; 필요", pos: "v./n.", phonetic: "/wɑːnt/", example: "I want to become fluent in English." },
  "wardrobe": { meaning: "옷장", pos: "n.", phonetic: "/ˈwɔːrdroʊb/", example: "Hang suits and jackets neatly inside the wooden wardrobe." },
  "warm": { meaning: "따뜻한, 훈훈한; 데우다", pos: "a./v.", phonetic: "/wɔːrm/", example: "Drink a warm cup of herbal tea." },
  "warm beef": { meaning: "warm beef 요리", pos: "n.", phonetic: "/warm beef/", example: "Order delicious warm beef at the restaurant." },
  "warm bread": { meaning: "warm bread 요리", pos: "n.", phonetic: "/warm bread/", example: "Order delicious warm bread at the restaurant." },
  "warm burger": { meaning: "warm burger 요리", pos: "n.", phonetic: "/warm burger/", example: "Order delicious warm burger at the restaurant." },
  "warm chicken": { meaning: "warm chicken 요리", pos: "n.", phonetic: "/warm chicken/", example: "Order delicious warm chicken at the restaurant." },
  "warm crepe": { meaning: "warm crepe 요리", pos: "n.", phonetic: "/warm crepe/", example: "Order delicious warm crepe at the restaurant." },
  "warm curry": { meaning: "warm curry 요리", pos: "n.", phonetic: "/warm curry/", example: "Order delicious warm curry at the restaurant." },
  "warm noodle": { meaning: "warm noodle 요리", pos: "n.", phonetic: "/warm noodle/", example: "Order delicious warm noodle at the restaurant." },
  "warm pasta": { meaning: "warm pasta 요리", pos: "n.", phonetic: "/warm pasta/", example: "Order delicious warm pasta at the restaurant." },
  "warm pizza": { meaning: "warm pizza 요리", pos: "n.", phonetic: "/warm pizza/", example: "Order delicious warm pizza at the restaurant." },
  "warm pork": { meaning: "warm pork 요리", pos: "n.", phonetic: "/warm pork/", example: "Order delicious warm pork at the restaurant." },
  "warm rice": { meaning: "warm rice 요리", pos: "n.", phonetic: "/warm rice/", example: "Order delicious warm rice at the restaurant." },
  "warm salad": { meaning: "warm salad 요리", pos: "n.", phonetic: "/warm salad/", example: "Order delicious warm salad at the restaurant." },
  "warm salmon": { meaning: "warm salmon 요리", pos: "n.", phonetic: "/warm salmon/", example: "Order delicious warm salmon at the restaurant." },
  "warm sandwich": { meaning: "warm sandwich 요리", pos: "n.", phonetic: "/warm sandwich/", example: "Order delicious warm sandwich at the restaurant." },
  "warm shrimp": { meaning: "warm shrimp 요리", pos: "n.", phonetic: "/warm shrimp/", example: "Order delicious warm shrimp at the restaurant." },
  "warm soup": { meaning: "warm soup 요리", pos: "n.", phonetic: "/warm soup/", example: "Order delicious warm soup at the restaurant." },
  "warm taco": { meaning: "warm taco 요리", pos: "n.", phonetic: "/warm taco/", example: "Order delicious warm taco at the restaurant." },
  "warm tofu": { meaning: "warm tofu 요리", pos: "n.", phonetic: "/warm tofu/", example: "Order delicious warm tofu at the restaurant." },
  "warm veggie": { meaning: "warm veggie 요리", pos: "n.", phonetic: "/warm veggie/", example: "Order delicious warm veggie at the restaurant." },
  "warm waffle": { meaning: "warm waffle 요리", pos: "n.", phonetic: "/warm waffle/", example: "Order delicious warm waffle at the restaurant." },
  "warmth": { meaning: "따뜻함, 온기, 친절", pos: "n.", phonetic: "/wɔːrmθ/", example: "Feel the warmth of kind teacher encouragement." },
  "warn": { meaning: "경고하다, 주의를 주다", pos: "v.", phonetic: "/wɔːrn/", example: "Warn against reckless spending." },
  "warrant": { meaning: "보증하다; 영장, 정당한 이유", pos: "v./n.", phonetic: "/ˈwɔːrənt/", example: "Effort warrants great future rewards." },
  "wash": { meaning: "씻다, 세탁하다; 세탁", pos: "v./n.", phonetic: "/wɔːʃ/", example: "Wash your hands before eating." },
  "waste": { meaning: "낭비하다; 낭비, 쓰레기", pos: "v./n.", phonetic: "/weɪst/", example: "Never waste precious study time." },
  "watch": { meaning: "보다, 지켜보다; 손목시계", pos: "v./n.", phonetic: "/wɑːtʃ/", example: "Look at your wristwatch for time." },
  "water": { meaning: "물; 물을 주다", pos: "n./v.", phonetic: "/ˈwɔːtər/", example: "Drink plenty of clean fresh water." },
  "water bottle": { meaning: "물병, 텀블러", pos: "n.", phonetic: "/ˈwɔːtər ˈbɑːtl/", example: "Refill your stainless water bottle at the airport hydration station." },
  "water park": { meaning: "워터파크, 물놀이 공원", pos: "n.", phonetic: "/ˈwɔːtər pɑːrk/", example: "Ride thrilling giant waterslides at the summer water park." },
  "watermelon juice": { meaning: "수박 주스", pos: "n.", phonetic: "/ˈwɔːtərmelən dʒuːs/", example: "Drink ice-blended fresh watermelon juice on hot days." },
  "waterproof jacket": { meaning: "방수 재킷", pos: "n.", phonetic: "/ˈwɔːtərpruːf ˈdʒækɪt/", example: "Wear a lightweight breathable waterproof jacket for hiking." },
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
  "wet wipes": { meaning: "물티슈", pos: "n.", phonetic: "/ˈwet waɪps/", example: "Wipe hands clean before eating using antibacterial wet wipes." },
  "whereas": { meaning: "~인 반면에, ~임에 비하여", pos: "conj.", phonetic: "/werˈæz/", example: "Some prefer math, whereas others prefer English." },
  "whisper": { meaning: "속삭이다; 속삭임", pos: "v./n.", phonetic: "/ˈwɪspər/", example: "Whisper quietly in the reading room." },
  "white": { meaning: "하얀, 흰색의; 흰색", pos: "a./n.", phonetic: "/waɪt/", example: "Fluffy white clouds in the blue sky." },
  "white wine": { meaning: "화이트 와인, 백포도주", pos: "n.", phonetic: "/ˌwaɪt ˈwaɪn/", example: "Pair crisp chilled Sauvignon Blanc white wine with grilled fish." },
  "wholesale": { meaning: "도매의, 대규모의; 도매로", pos: "a./ad.", phonetic: "/ˈhoʊlseɪl/", example: "Buy stationery at wholesale prices." },
  "widespread": { meaning: "널리 퍼진, 광범위한", pos: "a.", phonetic: "/ˈwaɪdspred/", example: "Widespread praise for the 3,000 dictionary." },
  "wi-fi password": { meaning: "와이파이 비밀번호", pos: "n.", phonetic: "/ˈwaɪ faɪ ˈpæswɜːrd/", example: "Ask the barista for the cafe's free guest wi-fi password." },
  "wilderness": { meaning: "황야, 황무지", pos: "n.", phonetic: "/ˈwɪldərnəs/", example: "Hike through the majestic wilderness." },
  "wind": { meaning: "바람; 감다", pos: "n./v.", phonetic: "/wɪnd/", example: "A gentle cool autumn wind." },
  "windbreaker": { meaning: "바람막이 점퍼, 윈드브레이커", pos: "n.", phonetic: "/ˈwɪndbreɪkər/", example: "Pack a packable nylon windbreaker for evening ocean breezes." },
  "window": { meaning: "창문, 창", pos: "n.", phonetic: "/ˈwɪndoʊ/", example: "Open the window for fresh air." },
  "window seat": { meaning: "창가 좌석", pos: "n.", phonetic: "/ˈwɪndoʊ siːt/", example: "Choose a window seat to enjoy views of the clouds and sunset." },
  "winter": { meaning: "겨울", pos: "n.", phonetic: "/ˈwɪntər/", example: "Snow falls quietly in cold winter." },
  "winter basket": { meaning: "winter basket (일상·여행 표현)", pos: "n.", phonetic: "/winter basket/", example: "Enjoy the wonderful winter basket during your trip." },
  "winter booth": { meaning: "winter booth (일상·여행 표현)", pos: "n.", phonetic: "/winter booth/", example: "Enjoy the wonderful winter booth during your trip." },
  "winter breeze": { meaning: "winter breeze (일상·여행 표현)", pos: "n.", phonetic: "/winter breeze/", example: "Enjoy the wonderful winter breeze during your trip." },
  "winter buffet": { meaning: "winter buffet (일상·여행 표현)", pos: "n.", phonetic: "/winter buffet/", example: "Enjoy the wonderful winter buffet during your trip." },
  "winter cafe": { meaning: "winter cafe (일상·여행 표현)", pos: "n.", phonetic: "/winter cafe/", example: "Enjoy the wonderful winter cafe during your trip." },
  "winter card": { meaning: "winter card (일상·여행 표현)", pos: "n.", phonetic: "/winter card/", example: "Enjoy the wonderful winter card during your trip." },
  "winter corner": { meaning: "winter corner (일상·여행 표현)", pos: "n.", phonetic: "/winter corner/", example: "Enjoy the wonderful winter corner during your trip." },
  "winter counter": { meaning: "winter counter (일상·여행 표현)", pos: "n.", phonetic: "/winter counter/", example: "Enjoy the wonderful winter counter during your trip." },
  "winter deck": { meaning: "winter deck (일상·여행 표현)", pos: "n.", phonetic: "/winter deck/", example: "Enjoy the wonderful winter deck during your trip." },
  "winter express": { meaning: "winter express (일상·여행 표현)", pos: "n.", phonetic: "/winter express/", example: "Enjoy the wonderful winter express during your trip." },
  "winter fare": { meaning: "winter fare (일상·여행 표현)", pos: "n.", phonetic: "/winter fare/", example: "Enjoy the wonderful winter fare during your trip." },
  "winter guide": { meaning: "winter guide (일상·여행 표현)", pos: "n.", phonetic: "/winter guide/", example: "Enjoy the wonderful winter guide during your trip." },
  "winter kiosk": { meaning: "winter kiosk (일상·여행 표현)", pos: "n.", phonetic: "/winter kiosk/", example: "Enjoy the wonderful winter kiosk during your trip." },
  "winter line": { meaning: "winter line (일상·여행 표현)", pos: "n.", phonetic: "/winter line/", example: "Enjoy the wonderful winter line during your trip." },
  "winter lounge": { meaning: "winter lounge (일상·여행 표현)", pos: "n.", phonetic: "/winter lounge/", example: "Enjoy the wonderful winter lounge during your trip." },
  "winter market": { meaning: "winter market (일상·여행 표현)", pos: "n.", phonetic: "/winter market/", example: "Enjoy the wonderful winter market during your trip." },
  "winter pass": { meaning: "winter pass (일상·여행 표현)", pos: "n.", phonetic: "/winter pass/", example: "Enjoy the wonderful winter pass during your trip." },
  "winter platter": { meaning: "winter platter (일상·여행 표현)", pos: "n.", phonetic: "/winter platter/", example: "Enjoy the wonderful winter platter during your trip." },
  "winter room": { meaning: "winter room (일상·여행 표현)", pos: "n.", phonetic: "/winter room/", example: "Enjoy the wonderful winter room during your trip." },
  "winter shuttle": { meaning: "winter shuttle (일상·여행 표현)", pos: "n.", phonetic: "/winter shuttle/", example: "Enjoy the wonderful winter shuttle during your trip." },
  "winter special": { meaning: "winter special (일상·여행 표현)", pos: "n.", phonetic: "/winter special/", example: "Enjoy the wonderful winter special during your trip." },
  "winter spot": { meaning: "winter spot (일상·여행 표현)", pos: "n.", phonetic: "/winter spot/", example: "Enjoy the wonderful winter spot during your trip." },
  "winter station": { meaning: "winter station (일상·여행 표현)", pos: "n.", phonetic: "/winter station/", example: "Enjoy the wonderful winter station during your trip." },
  "winter suite": { meaning: "winter suite (일상·여행 표현)", pos: "n.", phonetic: "/winter suite/", example: "Enjoy the wonderful winter suite during your trip." },
  "winter table": { meaning: "winter table (일상·여행 표현)", pos: "n.", phonetic: "/winter table/", example: "Enjoy the wonderful winter table during your trip." },
  "winter ticket": { meaning: "winter ticket (일상·여행 표현)", pos: "n.", phonetic: "/winter ticket/", example: "Enjoy the wonderful winter ticket during your trip." },
  "winter tour": { meaning: "winter tour (일상·여행 표현)", pos: "n.", phonetic: "/winter tour/", example: "Enjoy the wonderful winter tour during your trip." },
  "winter trail": { meaning: "winter trail (일상·여행 표현)", pos: "n.", phonetic: "/winter trail/", example: "Enjoy the wonderful winter trail during your trip." },
  "winter view": { meaning: "winter view (일상·여행 표현)", pos: "n.", phonetic: "/winter view/", example: "Enjoy the wonderful winter view during your trip." },
  "winter walk": { meaning: "winter walk (일상·여행 표현)", pos: "n.", phonetic: "/winter walk/", example: "Enjoy the wonderful winter walk during your trip." },
  "wireless charger": { meaning: "무선 충전기", pos: "n.", phonetic: "/ˈwaɪərləs ˈtʃɑːrdʒər/", example: "Place your phone on the bedside magnetic wireless charger." },
  "wireless device": { meaning: "wireless device 기기", pos: "n.", phonetic: "/wireless device/", example: "Use the wireless device for convenience in daily life." },
  "wireless display": { meaning: "wireless display 기기", pos: "n.", phonetic: "/wireless display/", example: "Use the wireless display for convenience in daily life." },
  "wireless earphone": { meaning: "wireless earphone 기기", pos: "n.", phonetic: "/wireless earphone/", example: "Use the wireless earphone for convenience in daily life." },
  "wireless gadget": { meaning: "wireless gadget 기기", pos: "n.", phonetic: "/wireless gadget/", example: "Use the wireless gadget for convenience in daily life." },
  "wireless headset": { meaning: "wireless headset 기기", pos: "n.", phonetic: "/wireless headset/", example: "Use the wireless headset for convenience in daily life." },
  "wireless keyboard": { meaning: "wireless keyboard 기기", pos: "n.", phonetic: "/wireless keyboard/", example: "Use the wireless keyboard for convenience in daily life." },
  "wireless monitor": { meaning: "wireless monitor 기기", pos: "n.", phonetic: "/wireless monitor/", example: "Use the wireless monitor for convenience in daily life." },
  "wireless mouse": { meaning: "wireless mouse 기기", pos: "n.", phonetic: "/wireless mouse/", example: "Use the wireless mouse for convenience in daily life." },
  "wireless pointer": { meaning: "wireless pointer 기기", pos: "n.", phonetic: "/wireless pointer/", example: "Use the wireless pointer for convenience in daily life." },
  "wireless scanner": { meaning: "wireless scanner 기기", pos: "n.", phonetic: "/wireless scanner/", example: "Use the wireless scanner for convenience in daily life." },
  "wireless sensor": { meaning: "wireless sensor 기기", pos: "n.", phonetic: "/wireless sensor/", example: "Use the wireless sensor for convenience in daily life." },
  "wireless socket": { meaning: "wireless socket 기기", pos: "n.", phonetic: "/wireless socket/", example: "Use the wireless socket for convenience in daily life." },
  "wireless speaker": { meaning: "wireless speaker 기기", pos: "n.", phonetic: "/wireless speaker/", example: "Use the wireless speaker for convenience in daily life." },
  "wireless tracker": { meaning: "wireless tracker 기기", pos: "n.", phonetic: "/wireless tracker/", example: "Use the wireless tracker for convenience in daily life." },
  "wisdom": { meaning: "지혜, 현명함", pos: "n.", phonetic: "/ˈwɪzdəm/", example: "Gain lifelong wisdom through books." },
  "withdraw": { meaning: "인출하다, 철회하다, 물러나다", pos: "v.", phonetic: "/wɪðˈdrɔː/", example: "Withdraw savings from the bank." },
  "withstand": { meaning: "견디다, 저항하다", pos: "v.", phonetic: "/wɪðˈstænd/", example: "Withstand challenges with perseverance." },
  "witness": { meaning: "목격하다; 목격자, 증인", pos: "v./n.", phonetic: "/ˈwɪtnəs/", example: "Witness your own remarkable growth." },
  "wizard": { meaning: "마법사, 마술사; 마법의", pos: "n./a.", phonetic: "/ˈwɪzərd/", example: "Become an English vocabulary wizard!" },
  "wok": { meaning: "궁중팬, 웍 (중식 냄비)", pos: "n.", phonetic: "/wɑːk/", example: "Stir-fry fresh vegetables and noodles quickly in a hot wok." },
  "woman": { meaning: "여성, 여자 (복수: women)", pos: "n.", phonetic: "/ˈwʊmən/", example: "A wise and kind woman." },
  "wood": { meaning: "나무, 목재, (복수) 숲", pos: "n.", phonetic: "/wʊd/", example: "Build a sturdy table with oak wood." },
  "wool sweater": { meaning: "울 스웨터, 양모 스웨터", pos: "n.", phonetic: "/ˌwʊl ˈswetər/", example: "Bundle up in a cozy hand-knit wool sweater in winter." },
  "word": { meaning: "단어, 낱말, 말", pos: "n.", phonetic: "/wɜːrd/", example: "Learn ten new words each day." },
  "work": { meaning: "일하다, 작동하다; 일, 작품", pos: "v./n.", phonetic: "/wɜːrk/", example: "Work hard to achieve your dreams." },
  "world": { meaning: "세계, 세상, 지구", pos: "n.", phonetic: "/wɜːrld/", example: "Travel around the beautiful world." },
  "worship": { meaning: "숭배하다, 예배하다; 숭배", pos: "v./n.", phonetic: "/ˈwɜːrʃɪp/", example: "Worship truth and moral goodness." },
  "worth": { meaning: "가치가 있는; 가치", pos: "a./n.", phonetic: "/wɜːrθ/", example: "This vocabulary dictionary is well worth learning." },
  "worthy": { meaning: "가치 있는, 훌륭한", pos: "a.", phonetic: "/ˈwɜːrði/", example: "A worthy goal of 3,000 words mastery." },
  "wound": { meaning: "상처, 부상; 상처를 입히다", pos: "n./v.", phonetic: "/wuːnd/", example: "Treat physical and emotional wounds." },
  "wrap": { meaning: "싸다, 포장하다; 랩, 포장지", pos: "v./n.", phonetic: "/ræp/", example: "Wrap the birthday present in shiny paper." },
  "wrap sandwich": { meaning: "랩 샌드위치, 또띠아 롤", pos: "n.", phonetic: "/ˈræp ˈsænwɪtʃ/", example: "Grab a grilled chicken and avocado wrap sandwich for lunch." },
  "wristband": { meaning: "손목 밴드, 입장 팔찌", pos: "n.", phonetic: "/ˈrɪstbænd/", example: "Wear the festival admission wristband at all times." },
  "write": { meaning: "쓰다, 작성하다, 편지를 쓰다", pos: "v.", phonetic: "/raɪt/", example: "Write new words five times in your notebook." },
  "writer": { meaning: "작가, 글쓴이", pos: "n.", phonetic: "/ˈraɪtər/", example: "The writer wrote an inspiring bestselling book." },
  "wrong": { meaning: "틀린, 잘못된, 그릇된; 잘못", pos: "a./n.", phonetic: "/rɔːŋ/", example: "Review questions answered wrong." },
  "year": { meaning: "해, 년, 1년, 학년", pos: "n.", phonetic: "/jɪr/", example: "Happy New Year to all students!" },
  "yellow": { meaning: "노란, 노란색의; 노란색", pos: "a./n.", phonetic: "/ˈjeloʊ/", example: "Bright yellow sunflowers." },
  "yes": { meaning: "네, 그렇습니다", pos: "interj.", phonetic: "/jes/", example: "Yes, I can do it!" },
  "yesterday": { meaning: "어제; 어제에", pos: "n./ad.", phonetic: "/ˈjestərdeɪ/", example: "Review what you learned yesterday." },
  "yield": { meaning: "산출하다, 양보하다, 굴복하다; 수확량", pos: "v./n.", phonetic: "/jiːld/", example: "Daily practice yields immense progress." },
  "yoga mat": { meaning: "요가 매트", pos: "n.", phonetic: "/ˈjoʊɡə mæt/", example: "Unroll your non-slip yoga mat for morning meditation." },
  "yogurt smoothie": { meaning: "요거트 스무디", pos: "n.", phonetic: "/ˈjoʊɡərt ˈsmuːði/", example: "Blend Greek yogurt and frozen blueberries into a thick smoothie." },
  "young": { meaning: "어린, 젊은, 청년의", pos: "a.", phonetic: "/jʌŋ/", example: "Cultivate big dreams while you are young." },
  "youth": { meaning: "젊음, 청춘, 청년", pos: "n.", phonetic: "/juːθ/", example: "Youth is the golden era of learning." },
  "youth hostel": { meaning: "유스호스텔, 청소년 숙소", pos: "n.", phonetic: "/ˈjuːθ ˌhɑːstl/", example: "Stay in budget-friendly shared dorms at the international youth hostel." },
  "zeal": { meaning: "열의, 열정", pos: "n.", phonetic: "/ziːl/", example: "Study English with passionate zeal." },
  "zealous": { meaning: "열심인, 열렬한", pos: "a.", phonetic: "/ˈzeləs/", example: "Zealous students eager to learn." },
  "zenith": { meaning: "정점, 절정, 천정", pos: "n.", phonetic: "/ˈzenɪθ/", example: "Reach the zenith of vocabulary mastery." },
  "zest": { meaning: "열정, 풍미, 묘미", pos: "n.", phonetic: "/zest/", example: "Approach life and study with zest." },
  "zinc": { meaning: "아연 (화학원소)", pos: "n.", phonetic: "/zɪŋk/", example: "Zinc is an essential mineral nutrient." },
  "zipper": { meaning: "지퍼", pos: "n.", phonetic: "/ˈzɪpər/", example: "Pull up the front zipper on your down winter jacket." },
  "zip-top bag": { meaning: "지퍼백, 밀폐 비닐봉지", pos: "n.", phonetic: "/ˈzɪp tɑːp bæɡ/", example: "Store airport liquids inside a clear quart-sized zip-top bag." },
  "zodiac": { meaning: "황도 12궁, 십이지", pos: "n.", phonetic: "/ˈzoʊdiæk/", example: "Explore constellations of the zodiac." },
  "zone": { meaning: "구역, 지대, 영역", pos: "n.", phonetic: "/zoʊn/", example: "Enter the quiet library study zone." },
  "zoo": { meaning: "동물원", pos: "n.", phonetic: "/zuː/", example: "See pandas and giraffes at the zoo." },
  "zoo tour": { meaning: "동물원 관람 투어", pos: "n.", phonetic: "/ˈzuː tʊr/", example: "Take children on a guided safari zoo tour to see wildlife." }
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
    STREAK: 'vq_streak',
    RANDOM_STATE: 'vq_random_state'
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

    // --- 랜덤 100 단어 상태 저장/복원 ---
    getRandomState() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.RANDOM_STATE) || 'null'); } catch { return null; }
    }
    setRandomState(state) { localStorage.setItem(STORAGE_KEYS.RANDOM_STATE, JSON.stringify(state)); }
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

      // 저장된 랜덤 100단어 상태 복원
      const savedRandomState = storage.getRandomState();
      if (savedRandomState) {
        if (Array.isArray(savedRandomState.list) && savedRandomState.list.length > 0) {
          this.activeWordList = savedRandomState.list;
        }
        if (typeof savedRandomState.page === 'number') {
          this.currentPage = savedRandomState.page;
        }
        if (typeof savedRandomState.mask === 'string') {
          this.maskMode = savedRandomState.mask;
        }
      }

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
      this.persistRandomState();
      this.showToast('🎲 100개 영단어가 무작위로 섞였습니다! (1페이지로 이동)');
      this.render();
    }

    resetRandomWordsOrder() {
      this.activeWordList = [...RANDOM_100_WORDS];
      this.currentPage = 1;
      this.persistRandomState();
      this.showToast('기본 순서(1~100번)로 초기화되었습니다.');
      this.render();
    }

    drawNewRandomSet() {
      // ESSENTIAL_DICT_KO에서 랜덤 100단어 뽑기
      const allKeys = Object.keys(ESSENTIAL_DICT_KO);
      const shuffled = [...allKeys];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      const picked = shuffled.slice(0, 100);
      this.activeWordList = picked.map((k, idx) => ({
        id: 'rand_' + k,
        num: idx + 1,
        word: k,
        phonetic: ESSENTIAL_DICT_KO[k].phonetic || '',
        pos: ESSENTIAL_DICT_KO[k].pos || 'n.',
        meaning: ESSENTIAL_DICT_KO[k].meaning,
        example: ESSENTIAL_DICT_KO[k].example || '',
        exampleKo: '',
        synonyms: [],
        koreanTip: ''
      }));
      this.currentPage = 1;
      this.persistRandomState();
      this.showToast('✨ 사전에서 새로운 100단어를 뽑았습니다! (1페이지로 이동)');
      this.render();
    }

    persistRandomState() {
      storage.setRandomState({
        list: this.activeWordList,
        page: this.currentPage,
        mask: this.maskMode
      });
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
                <button id="btn-new-100-draw" class="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-sm shadow-md transition flex items-center gap-1.5">
                  <span>✨ 새로운 100단어 뽑기</span>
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

      const newDrawBtn = document.getElementById('btn-new-100-draw');
      if (newDrawBtn) newDrawBtn.onclick = () => this.drawNewRandomSet();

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
          this.persistRandomState();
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
          this.persistRandomState();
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
            this.persistRandomState();
            this.renderTextbookTab(container);
            scrollToAnchor();
          }
        };
      }

      if (nextBtn) {
        nextBtn.onclick = () => {
          if (this.currentPage < totalPages) {
            this.currentPage += 1;
            this.persistRandomState();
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
            this.persistRandomState();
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
                <span class="text-xs font-mono text-slate-400 ${isWordMasked ? 'mask-blur' : ''}" title="${isWordMasked ? '클릭하면 발음이 보입니다' : ''}">${w.phonetic || ''}</span>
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
              <span class="text-xs font-mono text-slate-400 ${isWordMasked ? 'mask-blur' : ''}" title="${isWordMasked ? '클릭하면 발음이 보입니다' : ''}">${w.phonetic || ''}</span>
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
                  <span>⚡ 기초·중고교·수능 필수 5,000+ 내장 영한사전</span>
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
