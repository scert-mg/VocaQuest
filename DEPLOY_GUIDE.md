# 🌐 VocaQuest 무료 웹 호스팅 & 인터넷 배포 가이드

**VocaQuest**는 별도의 서버나 백엔드 설치가 필요 없는 **100% 정적 웹 애플리케이션(Client-side SPA)**으로 설계되어 있어, **무료 웹 호스팅 서비스에 30초 만에 업로드**하여 나만의 인터넷 주소(URL)를 만들 수 있습니다.

배포가 완료되면 스마트폰(iOS/Android), 태블릿, PC 어디서나 링크 하나로 접속하고 PWA 앱으로 설치할 수 있습니다!

---

## 🚀 가장 추천하는 3가지 무료 배포 방법

---

### 방법 1. Netlify Drop (가장 쉽고 빠름 ⭐ 30초 완료)
> **가입 후 폴더를 드래그 앤 드롭하기만 하면 즉시 무료 인터넷 주소가 생성됩니다.**

1. [**Netlify 공식 홈페이지 (https://app.netlify.com/drop)**](https://app.netlify.com/drop)에 접속합니다.
2. 회원가입 또는 로그인합니다 (Google 계정으로 3초 만에 가능).
3. 화면 중앙의 **"Drag and drop your site output folder here"** 박스에 바탕화면의 **`AppTest` 폴더 전체를 마우스로 끌어다 놓습니다(Drag & Drop)**.
4. 10초 내로 배포가 완료되며, `https://vocaquest-study.netlify.app` 같은 **나만의 무료 인터넷 주소(URL)**가 생성됩니다!
5. 이 주소를 친구들에게 공유하거나 스마트폰으로 접속하시면 됩니다.

---

### 방법 2. Vercel (초고속 글로벌 CDN & 무료 HTTPS)
> **깔끔한 도메인과 안정적인 속도를 제공하는 대표적인 호스팅 플랫폼입니다.**

1. [**Vercel 공식 홈페이지 (https://vercel.com)**](https://vercel.com)에 접속하여 로그인합니다.
2. 대시보드에서 **[Add New...]** ➔ **[Project]**를 클릭합니다.
3. GitHub 저장소와 연결하거나 Vercel CLI를 통해 `AppTest` 폴더를 선택하고 **[Deploy]** 버튼을 누릅니다.
4. `https://vocaquest.vercel.app` 과 같은 무료 보안 도메인이 즉시 발급됩니다.

---

### 방법 3. GitHub Pages (영구 무료 & 깃허브 연동)
> **GitHub에 코드를 백업하면서 무료 웹사이트로 호스팅하는 방법입니다.**

1. [**GitHub (https://github.com)**](https://github.com)에 로그인 후 새 저장소(New Repository)를 만듭니다 (예: `vocaquest`).
2. `AppTest` 폴더 안의 모든 파일(`index.html`, `manifest.json`, `css`, `js` 등)을 해당 저장소에 업로드(Commit & Push)합니다.
3. 저장소 상단의 **[Settings]** 탭 ➔ 좌측 메뉴의 **[Pages]** 클릭
4. **Branch** 항목에서 `main` (또는 `master`) 브랜치와 `/ (root)` 폴더를 선택하고 **[Save]**를 누릅니다.
5. 약 1분 후 `https://<내아이디>.github.io/vocaquest/` 주소로 전 세계 어디서나 접속할 수 있는 웹사이트가 완성됩니다!

---

## 📱 배포 후 스마트폰 홈 화면 앱 설치 (PWA)
배포된 웹 주소로 스마트폰에서 접속한 후:
- **아이폰 (Safari)**: 하단 **[공유 버튼 📤]** ➔ **[홈 화면에 추가]**
- **갤럭시 / 안드로이드 (Chrome)**: 우측 상단 **[메뉴 ⋮]** ➔ **[앱 설치]** 또는 **[홈 화면에 추가]**

이제 인터넷 연결 유무와 상관없이 실제 설치형 단어 암기 앱처럼 언제든지 실행하실 수 있습니다.
