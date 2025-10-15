# 브라우저 문제 해결 가이드

## 🔍 문제 진단

브라우저에서 회원가입/로그인이 작동하지 않는 경우 다음 단계로 진단해보세요.

---

## 1️⃣ 브라우저 개발자 도구 콘솔 확인

### Mac: `Cmd + Option + I`
### Windows: `F12`

**Console 탭에서 에러 메시지를 확인하세요.**

### 예상되는 에러들:

#### ❌ CORS 에러
```
Access to fetch at 'https://identitytoolkit.googleapis.com/...' from origin 'http://localhost:8000' 
has been blocked by CORS policy
```
**해결:** Firebase 콘솔에서 도메인 허용 필요

#### ❌ Firebase 초기화 실패
```
FirebaseError: Firebase: Error (auth/invalid-api-key).
```
**해결:** API Key 확인 필요

#### ❌ 이메일/비밀번호 로그인 비활성화
```
FirebaseError: Firebase: Error (auth/operation-not-allowed).
```
**해결:** Firebase 콘솔에서 이메일/비밀번호 인증 활성화 필요

---

## 2️⃣ Firebase Console 설정 확인

### Step 1: Authentication 활성화 확인

1. [Firebase Console](https://console.firebase.google.com/) 접속
2. 프로젝트 선택: **vibefireauth**
3. 좌측 메뉴에서 **Authentication** 클릭
4. **Sign-in method** 탭 클릭

### Step 2: 이메일/비밀번호 활성화

- **Email/Password** 항목 찾기
- **사용 설정됨** 상태인지 확인
- 비활성화되어 있다면:
  1. Email/Password 클릭
  2. **사용 설정** 토글 ON
  3. **저장** 클릭

### Step 3: 승인된 도메인 확인

1. **Authentication** > **Settings** 탭
2. **Authorized domains** 섹션 확인
3. 다음 도메인들이 있는지 확인:
   - `localhost`
   - `vibefireauth.firebaseapp.com`

**없다면 추가:**
1. **도메인 추가** 클릭
2. `localhost` 입력
3. **추가** 클릭

---

## 3️⃣ 브라우저 콘솔에서 Firebase 상태 확인

개발자 도구 Console에서 다음 명령어 실행:

```javascript
// Firebase Auth 객체 확인
console.log('Firebase Auth:', window.firebaseAuth);

// Firebase가 제대로 초기화되었는지 확인
console.log('Firebase App:', window.firebaseApp);

// Firebase 함수들이 로드되었는지 확인
console.log('Firebase Functions:', window.firebaseFunctions);
```

**정상적인 출력:**
```javascript
Firebase Auth: Auth {app: FirebaseAppImpl, ...}  // ✅
Firebase App: FirebaseAppImpl {name: '[DEFAULT]', ...}  // ✅
Firebase Functions: Object {createUserWithEmailAndPassword: ƒ, ...}  // ✅
```

**비정상적인 출력:**
```javascript
Firebase Auth: undefined  // ❌ 문제 있음
```

---

## 4️⃣ 수동으로 회원가입 테스트 (콘솔)

브라우저 Console에서 직접 실행:

```javascript
// 테스트 회원가입
window.firebaseFunctions.createUserWithEmailAndPassword(
    window.firebaseAuth, 
    'browsertest@test.com', 
    'test123456'
)
.then(result => {
    console.log('✅ 회원가입 성공!', result.user);
})
.catch(error => {
    console.error('❌ 에러 발생:', error.code, error.message);
});
```

---

## 5️⃣ 자주 발생하는 문제들

### 문제 1: 버튼 클릭해도 아무 반응 없음

**원인:** JavaScript 에러로 인해 이벤트 리스너가 등록되지 않음

**확인:**
```javascript
// Console에서 확인
console.log('Login Form:', document.getElementById('loginForm'));
console.log('Signup Form:', document.getElementById('signupForm'));
```

### 문제 2: "auth/operation-not-allowed" 에러

**원인:** Firebase Console에서 이메일/비밀번호 인증이 비활성화됨

**해결:**
1. Firebase Console → Authentication → Sign-in method
2. Email/Password 활성화

### 문제 3: "auth/invalid-api-key" 에러

**원인:** API Key가 잘못되었거나 프로젝트 설정이 잘못됨

**해결:** `index.html`의 Firebase Config 다시 확인

### 문제 4: CORS 에러

**원인:** localhost가 승인된 도메인에 없음

**해결:**
1. Firebase Console → Authentication → Settings
2. Authorized domains에 `localhost` 추가

---

## 6️⃣ 네트워크 요청 확인

개발자 도구의 **Network** 탭에서:

1. **Network** 탭 클릭
2. 회원가입 버튼 클릭
3. `identitytoolkit.googleapis.com` 요청 확인

**정상:**
- Status: 200 (성공)
- Response에 idToken 있음

**비정상:**
- Status: 400 (잘못된 요청)
- Status: 403 (권한 없음)
- Response에 에러 메시지

---

## 7️⃣ 빠른 해결 체크리스트

- [ ] Firebase Console에서 프로젝트가 **vibefireauth**인지 확인
- [ ] Authentication이 활성화되어 있는지 확인
- [ ] Email/Password 로그인 방식이 **사용 설정됨**인지 확인
- [ ] Authorized domains에 **localhost**가 있는지 확인
- [ ] 브라우저 Console에 에러가 없는지 확인
- [ ] 로컬 서버가 **http://localhost:8000**에서 실행 중인지 확인
- [ ] 브라우저를 새로고침(Cmd+R 또는 F5) 했는지 확인
- [ ] 캐시를 지우고 새로고침(Cmd+Shift+R 또는 Ctrl+Shift+R) 했는지 확인

---

## 8️⃣ 완전 새로고침 방법

캐시 문제일 수 있으므로:

**Mac:** `Cmd + Shift + R`
**Windows:** `Ctrl + Shift + F5`

또는:

1. 개발자 도구 열기
2. 새로고침 버튼 **우클릭**
3. **캐시 비우기 및 강력 새로고침** 선택

---

## 9️⃣ 다음 단계

위 모든 단계를 확인했는데도 작동하지 않는다면, 브라우저 Console의 에러 메시지를 확인해주세요.

가장 흔한 에러:
1. `auth/operation-not-allowed` → Email/Password 활성화 필요
2. `auth/invalid-api-key` → API Key 확인 필요
3. CORS 에러 → localhost 도메인 승인 필요

