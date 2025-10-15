// Firebase 함수들 가져오기 (안전장치 포함)
console.log('📄 app.js 로드 시작...');

// Firebase 객체들이 로드되었는지 확인
if (!window.firebaseAuth || !window.firebaseFunctions) {
    console.error('❌ Firebase가 아직 로드되지 않았습니다!');
    console.error('  - firebaseAuth:', window.firebaseAuth ? '✅' : '❌');
    console.error('  - firebaseFunctions:', window.firebaseFunctions ? '✅' : '❌');
    
    // Firebase 로드 대기
    const checkFirebase = () => {
        if (window.firebaseAuth && window.firebaseFunctions) {
            console.log('✅ Firebase 로드 완료, 초기화 진행...');
            initializeApp();
        } else {
            console.log('⏳ Firebase 로드 대기 중...');
            setTimeout(checkFirebase, 100);
        }
    };
    checkFirebase();
} else {
    console.log('✅ Firebase 이미 로드됨, 초기화 진행...');
    initializeApp();
}

function initializeApp() {
    const auth = window.firebaseAuth;
    const {
        createUserWithEmailAndPassword,
        signInWithEmailAndPassword,
        signOut,
        onAuthStateChanged,
        GoogleAuthProvider,
        signInWithPopup,
        sendPasswordResetEmail,
        updateProfile
    } = window.firebaseFunctions;

// DOM 요소
const authSection = document.getElementById('auth-section');
const userSection = document.getElementById('user-section');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const resetForm = document.getElementById('reset-form');

// 폼 전환 버튼
const showSignupBtn = document.getElementById('show-signup');
const showLoginBtn = document.getElementById('show-login');
const showResetBtn = document.getElementById('show-reset');
const backToLoginBtn = document.getElementById('back-to-login');

// 로그인 폼 요소
const loginFormElement = document.getElementById('loginForm');
const loginEmail = document.getElementById('login-email');
const loginPassword = document.getElementById('login-password');

// 회원가입 폼 요소
const signupFormElement = document.getElementById('signupForm');
const signupName = document.getElementById('signup-name');
const signupEmail = document.getElementById('signup-email');
const signupPassword = document.getElementById('signup-password');
const signupPasswordConfirm = document.getElementById('signup-password-confirm');

// 비밀번호 재설정 폼 요소
const resetFormElement = document.getElementById('resetForm');
const resetEmail = document.getElementById('reset-email');

// Google 로그인 버튼
const googleLoginBtn = document.getElementById('google-login-btn');

// 로그아웃 버튼
const logoutBtn = document.getElementById('logout-btn');

// 사용자 정보 표시 요소
const userNameElement = document.getElementById('user-name');
const userEmailElement = document.getElementById('user-email');
const userInitialElement = document.getElementById('user-initial');
const loginSuccessMessage = document.getElementById('login-success-message');
const userLoginIdElement = document.getElementById('user-login-id');
const userLoginTimeElement = document.getElementById('user-login-time');
const userCreatedElement = document.getElementById('user-created');
const userProviderElement = document.getElementById('user-provider');
const userVerifiedElement = document.getElementById('user-verified');

// ===== LocalStorage 관리 함수 =====

// 세션 저장
function saveToLocalStorage(user) {
    const userData = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        emailVerified: user.emailVerified,
        createdAt: user.metadata.creationTime,
        lastLoginAt: user.metadata.lastSignInTime,
        providerId: user.providerData[0]?.providerId || 'password'
    };
    localStorage.setItem('firebaseUser', JSON.stringify(userData));
    localStorage.setItem('isLoggedIn', 'true');
}

// 세션 불러오기
function loadFromLocalStorage() {
    const userData = localStorage.getItem('firebaseUser');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    return isLoggedIn === 'true' ? JSON.parse(userData) : null;
}

// 세션 초기화
function clearStorage() {
    localStorage.removeItem('firebaseUser');
    localStorage.removeItem('isLoggedIn');
    console.log('세션이 초기화되었습니다.');
}

// ===== 알림 메시지 함수 =====

function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notification-message');
    
    notificationMessage.textContent = message;
    notification.className = `notification ${type}`;
    
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 4000);
}

// ===== 폼 전환 함수 =====

function showLoginForm() {
    loginForm.classList.add('active');
    signupForm.classList.remove('active');
    resetForm.classList.remove('active');
}

function showSignupForm() {
    signupForm.classList.add('active');
    loginForm.classList.remove('active');
    resetForm.classList.remove('active');
}

function showResetForm() {
    resetForm.classList.add('active');
    loginForm.classList.remove('active');
    signupForm.classList.remove('active');
}

// ===== UI 업데이트 함수 =====

function updateUI(user) {
    if (user) {
        // 사용자 정보 표시
        const displayName = user.displayName || user.email.split('@')[0];
        const initial = displayName.charAt(0).toUpperCase();
        
        userNameElement.textContent = displayName;
        userEmailElement.textContent = user.email;
        userInitialElement.textContent = initial;
        
        // 로그인 성공 메시지
        const currentTime = new Date();
        const timeString = currentTime.toLocaleString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        loginSuccessMessage.textContent = `${displayName}님이 ${timeString}에 로그인하셨습니다.`;
        
        // 로그인 ID (이메일 주소)
        userLoginIdElement.textContent = user.email;
        
        // 로그인 시간 (마지막 로그인 시간)
        const loginTime = new Date(user.lastLoginAt || user.metadata?.lastSignInTime || Date.now());
        userLoginTimeElement.textContent = loginTime.toLocaleString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        // 날짜 포맷팅
        const createdDate = new Date(user.createdAt || user.metadata?.creationTime);
        userCreatedElement.textContent = createdDate.toLocaleDateString('ko-KR');
        
        // 로그인 방식 표시
        const provider = user.providerId || 'password';
        if (provider === 'google.com') {
            userProviderElement.textContent = 'Google';
        } else {
            userProviderElement.textContent = '이메일/비밀번호';
        }
        
        // 이메일 인증 여부
        userVerifiedElement.textContent = user.emailVerified ? '인증됨' : '미인증';
        
        // UI 전환
        authSection.classList.add('hidden');
        userSection.classList.remove('hidden');
        userSection.classList.add('active');
    } else {
        // 로그인 화면으로 전환
        userSection.classList.remove('active');
        userSection.classList.add('hidden');
        authSection.classList.remove('hidden');
        showLoginForm();
    }
}

// ===== 회원가입 함수 =====

async function handleSignup(e) {
    e.preventDefault();
    
    console.log('📝 회원가입 시도 중...');
    
    const name = signupName.value.trim();
    const email = signupEmail.value.trim();
    const password = signupPassword.value;
    const passwordConfirm = signupPasswordConfirm.value;
    
    console.log('  - 이름:', name);
    console.log('  - 이메일:', email);
    console.log('  - 비밀번호 길이:', password.length);
    
    // 비밀번호 확인
    if (password !== passwordConfirm) {
        console.error('❌ 비밀번호 불일치');
        showNotification('비밀번호가 일치하지 않습니다.', 'error');
        return;
    }
    
    if (password.length < 6) {
        console.error('❌ 비밀번호 너무 짧음');
        showNotification('비밀번호는 최소 6자리 이상이어야 합니다.', 'error');
        return;
    }
    
    try {
        console.log('🔥 Firebase 회원가입 API 호출 중...');
        // Firebase 회원가입
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log('✅ 회원가입 성공:', user.uid);
        
        // 사용자 프로필 업데이트 (이름 설정)
        await updateProfile(user, {
            displayName: name
        });
        
        // 로컬 스토리지에 저장
        saveToLocalStorage({
            ...user,
            displayName: name
        });
        
        showNotification(`${name}님, 회원가입을 환영합니다! 🎉`, 'success');
        
        // 폼 초기화
        signupFormElement.reset();
        
        // UI 업데이트
        updateUI({
            ...user,
            displayName: name
        });
        
    } catch (error) {
        console.error('❌ 회원가입 오류:', error);
        console.error('  - 에러 코드:', error.code);
        console.error('  - 에러 메시지:', error.message);
        
        let errorMessage = '회원가입 중 오류가 발생했습니다.';
        
        switch (error.code) {
            case 'auth/email-already-in-use':
                errorMessage = '이미 사용 중인 이메일입니다.';
                break;
            case 'auth/invalid-email':
                errorMessage = '유효하지 않은 이메일 형식입니다.';
                break;
            case 'auth/weak-password':
                errorMessage = '비밀번호가 너무 약합니다.';
                break;
            case 'auth/operation-not-allowed':
                errorMessage = '❗ 이메일/비밀번호 로그인이 Firebase Console에서 활성화되지 않았습니다.';
                console.error('🔧 해결 방법: Firebase Console → Authentication → Sign-in method → Email/Password 활성화');
                break;
            case 'auth/network-request-failed':
                errorMessage = '네트워크 연결을 확인해주세요.';
                break;
            default:
                errorMessage = `회원가입 실패: ${error.message}`;
        }
        
        showNotification(errorMessage, 'error');
    }
}

// ===== 로그인 함수 =====

async function handleLogin(e) {
    e.preventDefault();
    
    console.log('🔐 로그인 시도 중...');
    
    const email = loginEmail.value.trim();
    const password = loginPassword.value;
    
    console.log('  - 이메일:', email);
    console.log('  - 비밀번호 입력:', password ? '✅' : '❌');
    
    if (!email || !password) {
        console.error('❌ 이메일 또는 비밀번호 미입력');
        showNotification('이메일과 비밀번호를 입력해주세요.', 'error');
        return;
    }
    
    try {
        console.log('🔥 Firebase 로그인 API 호출 중...');
        // Firebase 로그인
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log('✅ 로그인 성공:', user.uid);
        
        // 로컬 스토리지에 저장
        saveToLocalStorage(user);
        
        const displayName = user.displayName || email.split('@')[0];
        showNotification(`${displayName}님, 환영합니다! 👋`, 'success');
        
        // 폼 초기화
        loginFormElement.reset();
        
        // UI 업데이트
        updateUI(user);
        
    } catch (error) {
        console.error('❌ 로그인 오류:', error);
        console.error('  - 에러 코드:', error.code);
        console.error('  - 에러 메시지:', error.message);
        
        let errorMessage = '로그인 중 오류가 발생했습니다.';
        
        switch (error.code) {
            case 'auth/user-not-found':
                errorMessage = '존재하지 않는 계정입니다.';
                break;
            case 'auth/wrong-password':
                errorMessage = '비밀번호가 올바르지 않습니다.';
                break;
            case 'auth/invalid-email':
                errorMessage = '유효하지 않은 이메일 형식입니다.';
                break;
            case 'auth/invalid-credential':
                errorMessage = '이메일 또는 비밀번호가 올바르지 않습니다.';
                break;
            case 'auth/operation-not-allowed':
                errorMessage = '❗ 이메일/비밀번호 로그인이 Firebase Console에서 활성화되지 않았습니다.';
                console.error('🔧 해결 방법: Firebase Console → Authentication → Sign-in method → Email/Password 활성화');
                break;
            case 'auth/network-request-failed':
                errorMessage = '네트워크 연결을 확인해주세요.';
                break;
            default:
                errorMessage = `로그인 실패: ${error.message}`;
        }
        
        showNotification(errorMessage, 'error');
    }
}

// ===== Google 로그인 함수 =====

async function handleGoogleLogin() {
    const provider = new GoogleAuthProvider();
    
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        
        // 로컬 스토리지에 저장
        saveToLocalStorage(user);
        
        showNotification(`${user.displayName}님, 환영합니다! 👋`, 'success');
        
        // UI 업데이트
        updateUI(user);
        
    } catch (error) {
        console.error('Google 로그인 오류:', error);
        let errorMessage = 'Google 로그인 중 오류가 발생했습니다.';
        
        switch (error.code) {
            case 'auth/popup-closed-by-user':
                errorMessage = '로그인 팝업이 닫혔습니다.';
                break;
            case 'auth/cancelled-popup-request':
                errorMessage = '로그인 요청이 취소되었습니다.';
                break;
        }
        
        showNotification(errorMessage, 'error');
    }
}

// ===== 비밀번호 재설정 함수 =====

async function handlePasswordReset(e) {
    e.preventDefault();
    
    const email = resetEmail.value.trim();
    
    if (!email) {
        showNotification('이메일을 입력해주세요.', 'error');
        return;
    }
    
    try {
        await sendPasswordResetEmail(auth, email);
        showNotification('비밀번호 재설정 이메일이 발송되었습니다. 📧', 'success');
        resetFormElement.reset();
        
        // 3초 후 로그인 폼으로 전환
        setTimeout(() => {
            showLoginForm();
        }, 3000);
        
    } catch (error) {
        console.error('비밀번호 재설정 오류:', error);
        let errorMessage = '비밀번호 재설정 중 오류가 발생했습니다.';
        
        switch (error.code) {
            case 'auth/user-not-found':
                errorMessage = '존재하지 않는 이메일입니다.';
                break;
            case 'auth/invalid-email':
                errorMessage = '유효하지 않은 이메일 형식입니다.';
                break;
        }
        
        showNotification(errorMessage, 'error');
    }
}

// ===== 로그아웃 함수 =====

async function handleLogout() {
    try {
        await signOut(auth);
        
        // 세션 초기화
        clearStorage();
        
        showNotification('로그아웃되었습니다. 👋', 'success');
        
        // UI 업데이트
        updateUI(null);
        
    } catch (error) {
        console.error('로그아웃 오류:', error);
        showNotification('로그아웃 중 오류가 발생했습니다.', 'error');
    }
}

// ===== 인증 상태 변경 감지 =====

onAuthStateChanged(auth, (user) => {
    if (user) {
        // 사용자가 로그인된 상태
        saveToLocalStorage(user);
        updateUI(user);
    } else {
        // 사용자가 로그아웃된 상태
        const savedUser = loadFromLocalStorage();
        if (savedUser) {
            // localStorage에 저장된 정보가 있으면 표시
            updateUI(savedUser);
        } else {
            updateUI(null);
        }
    }
});

// ===== 이벤트 리스너 등록 =====

// 폼 제출 이벤트
loginFormElement.addEventListener('submit', handleLogin);
signupFormElement.addEventListener('submit', handleSignup);
resetFormElement.addEventListener('submit', handlePasswordReset);

// 폼 전환 버튼
showSignupBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showSignupForm();
});

showLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showLoginForm();
});

showResetBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showResetForm();
});

backToLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showLoginForm();
});

// Google 로그인 버튼
googleLoginBtn.addEventListener('click', handleGoogleLogin);

// 로그아웃 버튼
logoutBtn.addEventListener('click', handleLogout);

    // ===== 초기화 및 디버깅 =====

    // Firebase 초기화 확인
    console.log('🔥 Firebase 초기화 상태:');
    console.log('  - Auth:', auth ? '✅ 로드됨' : '❌ 실패');
    console.log('  - Functions:', window.firebaseFunctions ? '✅ 로드됨' : '❌ 실패');
    console.log('  - App:', window.firebaseApp ? '✅ 로드됨' : '❌ 실패');

    if (!auth || !window.firebaseFunctions) {
        console.error('❌ Firebase가 제대로 로드되지 않았습니다!');
        showNotification('Firebase 초기화 실패. 페이지를 새로고침해주세요.', 'error');
        return;
    }

    // 페이지 로드 시 저장된 세션 확인
    window.addEventListener('load', () => {
        console.log('📄 페이지 로드 완료');
        
        const savedUser = loadFromLocalStorage();
        if (savedUser && !auth.currentUser) {
            // localStorage에는 정보가 있지만 Firebase 인증이 없는 경우
            // Firebase 인증 상태가 확인될 때까지 대기
            console.log('💾 저장된 세션을 확인 중...');
        }
        
        // 폼 요소들이 제대로 로드되었는지 확인
        console.log('📝 폼 요소 확인:');
        console.log('  - Login Form:', loginFormElement ? '✅' : '❌');
        console.log('  - Signup Form:', signupFormElement ? '✅' : '❌');
        console.log('  - Reset Form:', resetFormElement ? '✅' : '❌');
    });
}

